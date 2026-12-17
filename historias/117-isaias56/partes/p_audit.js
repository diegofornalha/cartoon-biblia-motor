// ═════════ [110] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/110-mulher-cananeia/partes/testes.sh) ═════════
// [revisão v104 · regra 199, de 103] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 700, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
// [revisão v111] o ponto Pw do vão do portão é VISTO pela câmera? (o primeiro objeto visível no raio, fora os cartões e o céu, é o próprio vão escuro)
const _rcA = new THREE.Raycaster(), _cardSet = new Set();
function arcoVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L + 0.05;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue;
    return !!(m.material && m.material.color && m.material.color.getHex() === 0x4a3020); }
  return false; }
const _migAnt = {}, _ajH = {};   // por QUADRO (round(t·30)): a altura de cada migalha e o aj de quem ajoelha (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1, nunca com o mesmo)
function auditoria110(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · de 106, regras 1/53/57/196 + pedido) AJOELHADA só com a câmera a ≥ 35° E com o MARCADOR (as solas à mostra); SENTADO é proibido (de frente lê em pé)
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: de frente lê em pé)`);
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  //   (V1b · regra 2) o AJOELHAR é animado: aj muda no máximo 0,25 por quadro (nada de troca por limiar); antes de _ajoelha.a ela está de pé, depois de _ajoelha.b de joelhos
  if (_ajoelha && cards[_ajoelha.k].m.visible) { const aj = (_pose[_ajoelha.k] || {}).aj || 0, f = Math.round(_t * 30);
    if (_t > _ajoelha.b + 0.05 && aj < 0.99) res.caixas.push(`AJOELHA: ${_ajoelha.k} ainda não está de joelhos depois de ${_ajoelha.b}`);
    const P = _ajH[f - 1]; if (P && P.cena === _cena && Math.abs(aj - P.aj) > 0.25) res.caixas.push(`AJOELHA de ${_ajoelha.k} SALTA ${Math.abs(aj - P.aj).toFixed(2)} num quadro (regra 2)`);
    _ajH[f] = { cena: _cena, aj }; }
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
      const mi = MOLD_IN(), e0 = x0 - mi, e1 = 1 - mi - x1;   // [115 · revisão 1] com a MOLDURA à vista a margem conta da borda INTERNA dela
      if (e0 < 0.05 || e1 < 0.05) res.caixas.push(`${k} a ${(Math.min(e0, e1) * 100).toFixed(1)}% (${(Math.min(e0, e1) * W).toFixed(0)} px) da borda ${e0 < 0.05 ? 'esquerda' : 'direita'}${mi ? ' INTERNA da moldura' : ''} (< 5%: nomeado ou do grupo)`); } }
  // (M2 · pedido + regras 12/107/112) as MIGALHAS caem SÓ DA MESA: cada migalha à vista nasceu na borda do tampo (userData.o na altura da mesa), só DESCE entre dois quadros
  //   seguidos e nunca passa a menos de 6% da largura do rosto de alguém (na tela) nem da boca do cachorrinho enquanto está no ar (nada sai da boca de ninguém)
  for (const m of MIGALHAS) { if (!visivel(m)) continue; const o = m.userData.o, id = MIGALHAS.indexOf(m), A = (_migAnt[Math.round(_t * 30) - 1] || {})[id];
    if (!o || !m.userData.mesa || o.y < MESA_QH - 0.02) { res.caixas.push('MIGALHA que não cai da MESA (nasce em outro lugar: pedido "nenhuma migalha sai da boca")'); break; }
    if (A && m.position.y > A.y + 1e-4) { res.caixas.push(`MIGALHA SOBE (${A.y.toFixed(3)} → ${m.position.y.toFixed(3)}): só cai`); break; }
    const q = proj(m.position.x, m.position.y, m.position.z); let perto = null;
    for (const [k] of vis) { const F = rostoCartao(k), f = proj(F.x, F.y, F.z); if (f[2] < 1 && Math.hypot(q[0] - f[0], (q[1] - f[1]) * H_W) / 2 < 0.06) perto = k; }
    if (perto) { res.caixas.push(`MIGALHA no rosto/boca de ${perto} (regras 12/107)`); break; }
    if (_cao && m.position.y > 0.08) { const b = proj(_cao.boca.x, _cao.boca.y, _cao.boca.z); if (Math.hypot(q[0] - b[0], (q[1] - b[1]) * H_W) / 2 < 0.025) { res.caixas.push('MIGALHA no ar junto da boca do CACHORRINHO (lê como cuspir)'); break; } } }
  { const f = Math.round(_t * 30), cur = _migAnt[f] = {}; for (const m of MIGALHAS) if (visivel(m)) cur[MIGALHAS.indexOf(m)] = { y: m.position.y }; }
  // (V10b · de 105, regra 35) as CONTAS da cura nunca em FILA RETA: ≥ 5 à vista com desvio < 2% da largura da reta entre a primeira e a última
  { const q = _contas.filter(m => m.visible).map(m => proj(m.position.x, m.position.y, m.position.z)).map(p => [(p[0] + 1) / 2 * W, (1 - p[1]) / 2 * H]).sort((a, b) => a[1] - b[1]);
    if (q.length >= 5) { const [a, b] = [q[0], q[q.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dev = Math.max(...q.map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L));
      if (dev < 0.02 * W) res.caixas.push(`CONTAS DA CURA em FILA RETA (desvio ${dev.toFixed(0)} px < 2% da largura: lê como colar/terço)`); } }
  // (M3 · regra 59 + pedido) a METÁFORA dos cachorrinhos só DENTRO da moldura dourada: cachorrinho ou migalha da mesa à vista sem a MOLDURA = ERRO;
  //   o cachorrinho de PERFIL na palavra (regra 186: a direção do focinho a ≥ 50° da direção da câmera) e INTEIRO (o _obj confere a borda)
  if ((CAO.G.visible || MIGALHAS.some(m => visivel(m) && m.userData.mesa)) && !MOLDURA.visible) res.caixas.push('METÁFORA (cachorrinho/migalhas) fora da MOLDURA dourada (regra 59)');
  if (CAO.G.visible) { const f = V3(1, 0, 0).applyQuaternion(CAO.G.quaternion).setY(0).normalize(), c = cam.position.clone().sub(CAO.G.position).setY(0).normalize(), ang = Math.acos(clamp(Math.abs(f.dot(c)), 0, 1)) * 180 / Math.PI;
    if (ang < 50) res.caixas.push(`CACHORRINHO de frente (${ang.toFixed(0)}° < 50°: regra 186, perde a silhueta)`); }
  // (C1 · regra 36 + pedido) o CLAMOR ("gritando", "tem compaixão"): olhos de choque ou de súplica, NUNCA sorriso; braço erguido acima do ombro = festa
  if (_clamor && _t >= _clamor.desde && cards[_clamor.k].m.visible) { const po = _pose[_clamor.k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`CLAMOR de ${_clamor.k} com SORRISO ('${po.e}': regra 36 lê como festa)`);
    for (const sd of [-1, 1]) if (po.arms && bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`CLAMOR de ${_clamor.k} com o braço ERGUIDO acima do ombro (regra 36)`); break; } }
  // (S1 · pedido "e ele… nada, silêncio total") no SILÊNCIO Jesus de boca fechada (nada de fala*) e sereno (nunca bravo nem triste)
  if (_silencio && _t >= _silencio.a && _t <= _silencio.b && cards[_silencio.k].m.visible) { const e = (_pose[_silencio.k] || {}).e || '';
    if (/^fala|talk/.test(e) || _falam.includes(_silencio.k)) res.caixas.push(`SILÊNCIO: ${_silencio.k} falando ('${e}')`);
    if (['raiva', 'triste'].includes(FAMILIA(e))) res.caixas.push(`SILÊNCIO: ${_silencio.k} com cara de ${FAMILIA(e)} ('${e}')`); }
  // (D2 · pedido + regras 58/75) "MANDA ELA EMBORA": o discípulo mostra o caminho de trás com a PALMA PARA CIMA (concha); palma vertical lê como "empurra"/"pare"; nada de mão em cima de ninguém
  if (_despacha && _t >= _despacha.desde && _t <= _despacha.ate && cards[_despacha.k].m.visible) { const po = _pose[_despacha.k] || {};
    if (po.palmas) res.caixas.push(`MANDA EMBORA: ${_despacha.k} com a palma VERTICAL (lê como empurrar/pare)`);
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`MANDA EMBORA: ${_despacha.k} sem a palma para cima`); }
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("frase pesada" dita com calma): família raiva/trama = ERRO
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  // (F1 · pedido) "GRANDE É A TUA FÉ": depois de 'desde', Jesus sorri (família alegre) com a palma ESQUERDA para cima, estendida para ela (à esquerda)
  if (_fe && _t >= _fe.desde && cards[_fe.k].m.visible) { const po = _pose[_fe.k] || {};
    if (FAMILIA(po.e) !== 'alegre' && po.e !== 'calmo' && po.e !== 'falaCalmo') res.caixas.push(`FÉ: ${_fe.k} sem sorriso ('${po.e}')`);   // [revisão v111] o sorriso FIRME e humilde (calmo/falaCalmo), nunca a gargalhada aberta
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`FÉ: ${_fe.k} sem a palma para cima para ela`); }
  // (C3 · pedido "luz suave e sorriso") a FILHA curada: depois de _curada.desde o desenho dela no catre SORRI e o brilho ATRÁS do peito existe; antes da cura, nunca sorri
  if (_cama && CAMA2D.m.visible && _cena.startsWith('20')) { const e = _cama.p.e;
    if (_curada && _t >= _curada.desde && FAMILIA(e) !== 'alegre') res.caixas.push(`CURADA: a filha sem sorriso ('${e}')`);
    if (_t < 55.84 && FAMILIA(e) === 'alegre') res.caixas.push('a filha SORRI antes da cura');
    if (_curada && _t >= _curada.desde && !_brilhoCama) res.caixas.push('CURADA: sem o brilho suave atrás do peito'); }
  // (C4 · pedido "sem nada assustador") a filha acamada: nada de olhos em X ('tired'), choque, medo ou choro no catre
  if (_cama && CAMA2D.m.visible && ['tired', 'choque', 'medo', 'panico', 'chora', 'grita', 'falaChoque', 'falaMedo'].includes(_cama.p.e)) res.caixas.push(`FILHA com expressão ASSUSTADORA no catre ('${_cama.p.e}')`);
  // (A1 · revisão v111 · regra 109) o ARCO ESCURO do portão da muralha (o vão de 2,0 × 2,3 m com o semicírculo em cima) nunca atrás da CABEÇA de ninguém:
  //   lê como capuz/cabelo. Amostra o vão em pontos de 10 cm e mede a distância, na tela, até o disco da cabeça desenhada (rosto ↔ topo) + 1% da largura
  //   (só conta o ponto do vão que a câmera VÊ: um raio da câmera até ele não bate antes em parede, casa ou muro — os cartões não contam)
  if (_fora) for (const [gx, gz] of ARCOS_H) { const pts = [];
    for (let x = -1.0; x <= 1.0001; x += 0.1) for (let y = 0.1; y <= 3.3; y += 0.1) { if (y > 2.3 && x * x + (y - 2.3) ** 2 > 1.0) continue; const q = proj(gx + x, y, gz); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) pts.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, V3(gx + x, y, gz - 0.02)]); }
    if (!pts.length) continue;
    for (const [k] of vis) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), T = topoCartao(k), f = proj(F.x, F.y, F.z), tq = proj(T.x, T.y, T.z); if (f[2] > 1) continue;
      const fx = (f[0] + 1) / 2 * W, fy = (1 - f[1]) / 2 * H, r = Math.hypot(fx - (tq[0] + 1) / 2 * W, fy - (1 - tq[1]) / 2 * H);
      let dm = 1e9; for (const [x, y, Pw] of pts) { const d = Math.hypot(x - fx, y - fy); if (d >= dm || d > r + 0.03 * W) continue; if (arcoVisto(Pw)) dm = d; }
      if (dm < r + 0.01 * W) { res.caixas.push(`ARCO escuro do portão atrás da cabeça de ${k} (regra 109: lê como capuz; a ${((dm - r) / W * 100).toFixed(1)}% do contorno)`); break; } } }
}
// ═════════ [115] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/115-bom-pastor/partes/testes.sh) ═════════
// [revisão 1] com a MOLDURA dourada à vista as margens contam da borda INTERNA dela (a barra ocupa 2,57% de cada lado: ±0,4825 + 0,0175, ×1,02)
function MOLD_IN() { return MOLDURA.visible ? 0.0257 : 0; }
function vaoCabecas(a, b) { const A = cabecaTela(a), Bc = cabecaTela(b); if (!A || !Bc) return null; const dx = Bc.px[0] - A.px[0], dy = Bc.px[1] - A.px[1], d = Math.hypot(dx, dy);
  const rr = E => { const c = dx / Math.max(d, 1e-6), s = dy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }; return d - rr(A) - rr(Bc); }
const SPx = Pw => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
const pxU = k => { const a = SPx(poseCartao(k, 300, 400)), b = SPx(poseCartao(k, 300, 500)); return Math.hypot(a[0] - b[0], a[1] - b[1]) / 100; };   // px da tela por unidade do cartão
const fPx = () => (H / 2) / Math.tan(cam.fov * Math.PI / 360);
// a OVELHA DESENHADA na tela: um círculo por peça visível (os tufos de lã, a cabeça, as pernas, as PATAS da frente do peito), com a distância à câmera
function ovFormas() { const out = [], f = fPx(); if (!OVELHA_P.G.visible) return out;
  const esf = (m, tipo) => { if (!m.isMesh || !visivel(m)) return; const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const C = g.boundingSphere.center.clone().applyMatrix4(m.matrixWorld);
    const sc = new THREE.Vector3().setFromMatrixScale(m.matrixWorld), rw = g.boundingSphere.radius * Math.min(sc.x, sc.y, sc.z), q = SPx(C), d = cam.position.distanceTo(C); if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo }); };
  OVELHA_P.corpo.children.forEach(m => esf(m, 'lã')); esf(OVELHA_P.H.children[0], 'cabeça'); esf(OVELHA_P.rabo, 'lã');
  for (const p of OVELHA_P.pernas) if (p.visible) for (let i = 0; i <= 4; i++) { const C = p.localToWorld(V3(0, -0.34 * i / 4, 0)), q = SPx(C), d = cam.position.distanceTo(C), rw = 0.045 * OV_S; if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo: 'perna' }); }
  if (PATAS.visible) for (const P of PATA) { const A = P.g.getWorldPosition(V3(0, 0, 0)), B = P.h.getWorldPosition(V3(0, 0, 0)); for (let i = 0; i <= 8; i++) { const C = A.clone().lerp(B, i / 8), q = SPx(C), d = cam.position.distanceTo(C), rw = 0.034;
    if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo: 'pata' }); } }
  return out; }
// o alfa do cartão k (desenho) em (u, v): > 40 = há desenho ali (corpo, cabeça, braço)
function alfaCartao(k, u, v) { const c = cards[k], q = c.q, x = Math.floor((u + 100) * q), y = Math.floor(v * q); if (x < 0 || y < 0 || x >= 800 * q || y >= 1000 * q) return 0; return c.g.getImageData(x, y, 1, 1).data[3]; }
// a distância (px) de um ponto da tela ao contorno da cabeça DESENHADA de k (a elipse da R6/C5), positiva fora
// [revisão 1] quanto o ponto Pw está À FRENTE do PLANO do cartão k (m; > 0 = do lado da câmera). A distância até a câmera não serve: o cartão tem a origem nos PÉS
function frentePlano(k, Pw) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)); if (n.dot(cam.position.clone().sub(m.position)) < 0) n.negate(); return n.dot(Pw.clone().sub(m.position)); }
function foraCabeca(k, x, y) { const E = cabecaTela(k); if (!E) return 1e9; const dx = x - E.px[0], dy = y - E.px[1], d = Math.hypot(dx, dy) || 1e-6, c = dx / d, s = dy / d; return d - 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }
const _geralE = {}, _ladoOv = {};
function auditoria115(res, vis) {
  const vk = vis.map(([k]) => k), mi = MOLD_IN();
  // (R2 · de 111, regras 7/51/64/193) ALTURA VISÍVEL: a altura de quem está no _foco ou no _grupo medida só na parte que APARECE no quadro (o topo e o pé recortados
  //   pelas bordas de cima e de baixo); quem está no _grupo também precisa de ≥ 25%
  if (_alt > 0) for (const k of new Set([..._foco, ...(_grupo ? _grupo.ks : [])])) { if (!cards[k] || !cards[k].m.visible || (_pose[k] || {}).luz) continue;
    const yt = Math.max(0, SPx(topoCartao(k))[1]), yb = Math.min(H, SPx(cards[k].m.position)[1]), av = (yb - yt) / H, lim = Math.max(_foco.includes(k) ? _alt : 0, _grupo && _grupo.ks.includes(k) ? 0.25 : 0) - 0.004;
    if (av < lim) res.caixas.push(`ALTURA VISÍVEL de ${k} ${(av * 100).toFixed(1)}% < ${(lim * 100 + 0.4).toFixed(0)}% (só a parte dentro do quadro conta: regras 7/64)`); }
  // (G1 · regras 7/51/193 + pedido + revisão 1) NINGUÉM PEQUENO REAGE: todo cartão VISÍVEL que troca de expressão, olhar, CABEÇA (virar/queixo/erguer), inclinação ou braços
  //   dentro do plano precisa de ≥ 25% de altura visível (tolerância 0,1 ponto). Compara com a 1ª pose do plano (o AUDIT pode rodar o mesmo quadro mais de uma vez)
  for (const k of Object.keys(cards).filter(k => cards[k].m.visible)) { const po = _pose[k]; if (!po || po.luz) continue; const n2 = x => (+x || 0).toFixed(2);
    const id = _cena + '|' + k, sig = [po.e, n2(po.look), n2(po.cabeca), n2(po.queixo), n2(po.ergue), n2(po.lean), ...Object.values(po.arms || {}).map(n2)].join(','), A = _geralE[id];
    if (A === undefined) { _geralE[id] = sig; continue; } if (A === sig) continue;
    const yt = Math.max(0, SPx(topoCartao(k))[1]), yb = Math.min(H, SPx(cards[k].m.position)[1]), av = (yb - yt) / H;
    if (av < 0.249 && yb > 0 && yt < H) res.caixas.push(`PEQUENO REAGE: ${k} muda (expressão/olhar/cabeça/braços) com ${(av * 100).toFixed(1)}% de altura (< 25%: regras 7/51/193)`); }
  // (O1 · pedido) a OVELHA PROTAGONISTA legível: nos planos dela (_ovProt), inteira no quadro, a ≥ 5% das bordas (INTERNAS da moldura) e com ≥ 10% da altura da tela
  if (_ovProt && OVELHA_P.G.visible) { const b = new THREE.Box3().setFromObject(OVELHA_P.corpo).union(new THREE.Box3().setFromObject(OVELHA_P.H)); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const s = SPx(V3(x, y, z)); x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); }
    if ((y1 - y0) / H < 0.10) res.caixas.push(`OVELHA protagonista pequena (${((y1 - y0) / H * 100).toFixed(1)}% < 10% da altura)`);
    if (x0 < (mi + 0.05) * W || x1 > (1 - mi - 0.05) * W || y0 < (mi + 0.03) * H || y1 > (1 - mi - 0.03) * H) res.caixas.push(`OVELHA protagonista cortada ou a menos de 5% da borda${mi ? ' interna da moldura' : ''}`); }
  // (K1 · revisão 1) o OBJETO-CHAVE (_obj) inteiro e a ≥ 5% das bordas de lado (INTERNAS da moldura quando ela está à vista)
  if (_obj && Array.isArray(_obj[1])) { const c = caixaTela(_obj[1]); if (c) { const e0 = (c.x0 + 1) / 2 - mi, e1 = 1 - mi - (c.x1 + 1) / 2;
    if (e0 < 0.05 || e1 < 0.05) res.caixas.push(`OBJETO-CHAVE ${_obj[0]} a ${(Math.min(e0, e1) * 100).toFixed(1)}% da borda${mi ? ' interna da moldura' : ''} (< 5%)`); } }
  // (P2 · regras 16/102 + revisão 1 · 1–3) PEGAR A OVELHA: desde o toque, as DUAS mãos DESENHADAS (as do cartão, não o alvo declarado) a ≤ 3% da largura da ovelha
  //   DESENHADA (os tufos, a cabeça, as pernas ou as patas, na tela); e nenhuma mão escondida atrás da lã que está NA FRENTE do cartão (sem a mão desenhada por cima)
  if (_pegaOv && cards[_pegaOv.k].m.visible) { const k = _pegaOv.k, po = _pose[k], fs = ovFormas(), u1 = pxU(k), cd = cam.position.distanceTo(cards[k].m.position);
    for (const sd of [-1, 1]) { if (sd < 0 ? !_pegaOv.esq : !_pegaOv.dir) continue;   /* [revisão 2] cada mão só enquanto SEGURA (a direita do toque até soltar a barriga; as duas desde que as patas chegam) */ const [u, v] = bracoPos(po.arms, sd).mao, h = SPx(poseCartao(k, u, v)), rh = 19 * u1, lado = sd < 0 ? 'esquerda' : 'direita'; let dm = 1e9, cobre = null;
      for (const c of fs) { const dd = Math.hypot(h[0] - c.x, h[1] - c.y) - c.r; dm = Math.min(dm, dd - rh); if (dd < 0 && frentePlano(k, c.P) > 0.02) cobre = c; }
      if (dm > 0.03 * W) { res.caixas.push(`PEGAR: a mão ${lado} de ${k} a ${(dm / W * 100).toFixed(1)}% da ovelha desenhada (> 3%: não segura)`); break; }
      if (cobre && !MAO3.some(m => m.g.visible && Math.hypot(SPx(m.g.position)[0] - h[0], SPx(m.g.position)[1] - h[1]) < 0.01 * W)) { res.caixas.push(`PEGAR: a mão ${lado} de ${k} ESCONDIDA atrás da ${cobre.tipo} (na frente do cartão)`); break; } } }
  // (O2 · pedido "carregar nos ombros" + regras 16/132/199 + revisão 1 · 4) NOS OMBROS: as duas mãos DESENHADAS a ≤ 3% das PATAS (segurando de fato) e desenhadas POR CIMA
  //   delas (o disco da mão à vista no lugar da mão do cartão); a CABEÇA da ovelha a ≥ 2% da largura do contorno DESENHADO da cabeça do pastor (a elipse da R6);
  //   o corpo dela ATRÁS do cartão (nos ombros, nunca na frente do peito)
  if (_carrega && cards[_carrega.k].m.visible) { const k = _carrega.k, po = _pose[k], u1 = pxU(k), fs = ovFormas().filter(c => c.tipo === 'pata');
    if (!fs.length) res.caixas.push(`OMBROS: as patas da ovelha não aparecem na frente do peito de ${k}`);
    else for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, h = SPx(poseCartao(k, u, v)), lado = sd < 0 ? 'esquerda' : 'direita', dm = Math.min(...fs.map(c => Math.hypot(h[0] - c.x, h[1] - c.y) - c.r)) - 19 * u1;
      if (dm > 0.03 * W) { res.caixas.push(`OMBROS: a mão ${lado} de ${k} longe das patas (${(dm / W * 100).toFixed(1)}% > 3%)`); break; }
      if (!MAO3.some(m => m.g.visible && Math.hypot(SPx(m.g.position)[0] - h[0], SPx(m.g.position)[1] - h[1]) < 0.01 * W)) { res.caixas.push(`OMBROS: a mão ${lado} de ${k} ESCONDIDA pelas patas (sem a mão desenhada por cima)`); break; } }
    const Hc = OVELHA_P.H.localToWorld(V3(0.08, 0, 0)), q = SPx(Hc), rH = 0.15 * 1.25 * OV_S * fPx() / cam.position.distanceTo(Hc), dh = foraCabeca(k, q[0], q[1]) - rH;
    if (dh < 0.02 * W) res.caixas.push(`OMBROS: a cabeça da ovelha a ${(dh / W * 100).toFixed(1)}% do contorno da cabeça de ${k} (< 2%: encostada)`);
    if (frentePlano(k, OVELHA_P.corpo.getWorldPosition(V3(0, 0, 0))) > 0) res.caixas.push(`OMBROS: o corpo da ovelha NA FRENTE do cartão de ${k} (lê como abraço, não nos ombros)`); }
  // (R5 · regra 199 + revisão 1 · 2) a OVELHA (lã, cabeça, pernas, patas) NA FRENTE do cartão de alguém nunca cobre o contorno DESENHADO da cabeça dele (rosto, barba)
  { const fs = ovFormas(); if (fs.length) for (const [k] of vis) { const cd = cam.position.distanceTo(cards[k].m.position);
    const c = fs.find(c => frentePlano(k, c.P) > 0.02 && foraCabeca(k, c.x, c.y) < c.r); if (c) { res.caixas.push(`OVELHA (${c.tipo}) na frente do ROSTO/BARBA de ${k} (regra 199)`); break; } } }
  // (R6 · revisão 1 · 1) a OVELHA nunca ATRAVESSA o cartão de quem a pega/carrega onde ele está desenhado: um tufo de lã cortado pelo plano do cartão (|dist| < raio) sobre
  //   o desenho (alfa do canvas), ou o corpo que troca de lado (frente ↔ trás) entre dois quadros seguidos com o centro sobre o desenho = ERRO
  { const ko = (_pegaOv || _carrega || {}).k; if (ko && cards[ko].m.visible && OVELHA_P.G.visible) { const m = cards[ko].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a));
    if (n.dot(cam.position.clone().sub(m.position)) < 0) n.negate();
    let err = null; for (const c of ovFormas().filter(c => c.tipo === 'lã')) { const sd = n.dot(c.P.clone().sub(m.position)); if (Math.abs(sd) >= c.rw) continue; const [u, v] = uvVis(ko, c.P); if (alfaCartao(ko, u, v) > 40) { err = c; break; } }
    if (err) res.caixas.push(`OVELHA ATRAVESSA o cartão de ${ko} (um tufo cortado pelo plano dele, sobre o desenho)`);
    const f = Math.round(_t * 30), Cw = OVELHA_P.corpo.getWorldPosition(V3(0, 0, 0)), lado = Math.sign(n.dot(Cw.clone().sub(m.position))), A = _ladoOv[f - 1];
    if (A && A.cena === _cena && A.lado !== lado) { const [u, v] = uvVis(ko, Cw); if (alfaCartao(ko, u, v) > 40) res.caixas.push(`OVELHA PASSA de ${lado > 0 ? 'trás para a frente' : 'frente para trás'} do cartão de ${ko} SOBRE o desenho (salta através dele)`); }
    _ladoOv[f] = { cena: _cena, lado }; } }
  // (C6 · revisão 1 · 10) o CAJADO não some: do 07 ao 13 o pastor à vista tem o cajado na mão (desenhado: _pose.cajado) ou o cajado LARGADO está no chão (CAJADO3)
  if (cards.pastor.m.visible && _t >= 16.36 && _t < 31.22 && !((_pose.pastor || {}).cajado || CAJADO3.visible)) res.caixas.push('CAJADO sumiu (nem na mão do pastor nem largado no chão)');
  // (J3 · revisão 1 · 11) JESUS de olhos ABERTOS: nada de pálpebras caídas (calmo/sereno/semi: lê como deboche ao lado do meio sorriso)
  if (cards.jesus.m.visible && ['calmo', 'falaCalmo', 'sereno', 'serenoSorri', 'semi', 'falaSereno', 'sleep', 'happy'].includes((_pose.jesus || {}).e)) res.caixas.push(`JESUS com as pálpebras caídas ('${_pose.jesus.e}': lê como deboche)`);
  // (B1 · pedido "nada de bronca") depois de _semBronca.desde o pastor sem cara de raiva/choque e sem palma vertical ("pare")
  if (_semBronca && _t >= _semBronca.desde && cards[_semBronca.k].m.visible) { const po = _pose[_semBronca.k] || {};
    if (['raiva', 'choque', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`BRONCA: ${_semBronca.k} com cara de ${FAMILIA(po.e)} ('${po.e}')`); if (po.palmas) res.caixas.push(`BRONCA: ${_semBronca.k} com a palma vertical`); }
  // (J2 · tom) Jesus nunca bravo nem com desprezo, nem o pastor (família raiva/trama = ERRO)
  for (const k of ['jesus', 'pastor']) if (cards[k].m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose[k] || {}).e))) res.caixas.push(`${k.toUpperCase()} com cara de ${FAMILIA(_pose[k].e)} ('${_pose[k].e}')`);
  // (F2 · regra 36 às avessas + pedido + revisão 1) a FESTA dos vizinhos: sorriso (família alegre) e as mãos abertas à altura do peito — nenhuma mão acima do OMBRO (v < 455)
  if (_festa && _t >= _festa.desde) for (const k of _festa.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (FAMILIA(po.e) !== 'alegre') res.caixas.push(`FESTA: ${k} sem sorriso ('${po.e}')`);
    if (po.arms) for (const sd of [-1, 1]) { const v = bracoPos(po.arms, sd).mao[1]; if (v < 455) { res.caixas.push(`FESTA: mão de ${k} erguida acima do ombro (v ${v.toFixed(0)} < 455: lê como torcida, regra 36)`); break; } } }
  // (S2 · pedido "sem graça") depois de _semGraca.desde os fariseus NÃO sorriem e desviam o olhar de Jesus (olham para baixo/para o lado: queixo ou look para fora)
  if (_semGraca && _t >= _semGraca.desde) for (const k of _semGraca.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`SEM GRAÇA: ${k} sorrindo ('${po.e}')`); if ((po.queixo || 0) < 0.15) res.caixas.push(`SEM GRAÇA: ${k} de cabeça erguida (sem baixar o rosto)`); }
  // (A2 · pedido "se arrepende") depois de _arrepende.b o publicano ERGUE o rosto (ergue > 0) e não está triste; antes de _arrepende.a, cabeça baixa (queixo)
  if (_arrepende && cards[_arrepende.k].m.visible) { const po = _pose[_arrepende.k] || {};
    if (_t >= _arrepende.b && (FAMILIA(po.e) === 'triste' || (po.ergue || 0) < 0.1)) res.caixas.push(`ARREPENDE: ${_arrepende.k} não ergue o rosto aliviado depois de ${_arrepende.b}`);
    if (_t < _arrepende.a && (po.queixo || 0) < 0.2) res.caixas.push(`ARREPENDE: ${_arrepende.k} de cabeça erguida antes do arrependimento`); }
  // (C5 · regra 195 + revisão 1 · 9) COCHICHO: o vão entre as cabeças DESENHADAS (a mesma elipse da R6) entre 2% e 5% da largura: encostadas não, longe também não (não lê)
  if (_cochicha && _t >= _cochicha.desde) { const [a, b] = _cochicha.ks; if (cards[a].m.visible && cards[b].m.visible) { const v = vaoCabecas(a, b);
    if (v !== null && v < 0.02 * W) res.caixas.push(`COCHICHO com as cabeças encostadas (vão ${(v / W * 100).toFixed(1)}% < 2%)`);
    if (v !== null && v > 0.05 * W) res.caixas.push(`COCHICHO com as cabeças LONGE (vão ${(v / W * 100).toFixed(1)}% > 5%: não lê como cochicho)`); } }
  // (P1 · regra 59) a PARÁBOLA (pastor, rebanho, ovelha perdida) só DENTRO da moldura dourada; fora da parábola, sem moldura
  const temParab = cards.pastor.m.visible || OVELHA_P.G.visible || REBANHO.some(a => a.G.visible);
  if (temParab && !MOLDURA.visible) res.caixas.push('PARÁBOLA (pastor/ovelhas) fora da MOLDURA dourada (regra 59)');
  if (!temParab && !_parabola && MOLDURA.visible && !_metafora) res.caixas.push('MOLDURA dourada fora da parábola');
  // (O3 · regras 35/185 + revisão 1 · 12) o REBANHO nunca em FILA ("lagarta"), reta OU CURVA, de 3 ou mais: na tela, A → B → C vizinhas com os dois passos IGUAIS (± 15%,
  //   ≤ 1,6× a distância típica entre vizinhas), a direção virando ≤ 30° em B e as três viradas para o mesmo lado (o focinho na tela a ≤ 30°) = ERRO
  { const q = REBANHO.filter(a => a.G.visible).map(a => { const s = SPx(a.G.position), f = SPx(a.G.localToWorld(V3(1, 0, 0))); return { x: s[0], y: s[1], z: s[2], ang: Math.atan2(f[1] - s[1], f[0] - s[0]) }; })
      .filter(s => s.z < 1 && s.x > 0 && s.x < W && s.y > 0 && s.y < H);
    if (q.length >= 3) { const nn = q.map((a, i) => Math.min(...q.filter((_, j) => j !== i).map(b => Math.hypot(a.x - b.x, a.y - b.y)))).sort((a, b) => a - b), tip = nn[Math.floor(nn.length / 2)];
      const dAng = (a, b) => Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
      let fila = null; for (let i = 0; i < q.length && !fila; i++) for (let j = 0; j < q.length && !fila; j++) { if (j === i) continue; const A = q[i], B = q[j], d1 = Math.hypot(B.x - A.x, B.y - A.y); if (d1 > 1.6 * tip || d1 < 0.02 * W) continue;
        for (let l = 0; l < q.length && !fila; l++) { if (l === i || l === j) continue; const C = q[l], d2 = Math.hypot(C.x - B.x, C.y - B.y); if (Math.abs(d2 - d1) > 0.15 * d1) continue;
          if (dAng(Math.atan2(B.y - A.y, B.x - A.x), Math.atan2(C.y - B.y, C.x - B.x)) > Math.PI / 6) continue; if (dAng(A.ang, B.ang) > Math.PI / 6 || dAng(B.ang, C.ang) > Math.PI / 6 || dAng(A.ang, C.ang) > Math.PI / 6) continue; fila = [A, B, C]; } }
      if (fila) res.caixas.push(`REBANHO em FILA (regra 35: lagarta; 3 ovelhas em passos iguais, viradas para o mesmo lado, perto de x ${fila[1].x.toFixed(0)}, y ${fila[1].y.toFixed(0)})`);
      // [revisão 3 · d] (O3c · regra 35) a mesma LINHA de 3 (passos iguais ± 15%, virando ≤ 30°, ≤ 1,6× a típica) com as ovelhas viradas para lados DIFERENTES também é fila
      if (!fila) { let lin = null; for (let i = 0; i < q.length && !lin; i++) for (let j = 0; j < q.length && !lin; j++) { if (j === i) continue; const A = q[i], B = q[j], d1 = Math.hypot(B.x - A.x, B.y - A.y); if (d1 > 1.6 * tip || d1 < 0.02 * W) continue;
          for (let l = 0; l < q.length && !lin; l++) { if (l === i || l === j) continue; const C = q[l], d2 = Math.hypot(C.x - B.x, C.y - B.y); if (Math.abs(d2 - d1) > 0.15 * d1) continue;
            if (dAng(Math.atan2(B.y - A.y, B.x - A.x), Math.atan2(C.y - B.y, C.x - B.x)) > Math.PI / 6) continue; lin = [A, B, C, d2 / d1]; } }
        if (lin) res.caixas.push(`REBANHO em LINHA de 3 (regra 35: passos iguais, viradas para lados diferentes, passo ×${lin[3].toFixed(2)}, perto de x ${lin[1].x.toFixed(0)}, y ${lin[1].y.toFixed(0)})`); } } }
  // (O4 · regras 65/68/181 + revisão 1 · 12) nenhuma ovelha do rebanho FATIADA pela borda do quadro, nem a menos de 5% da borda (INTERNA da moldura, quando à vista)
  for (const a of REBANHO) { if (!a.G.visible) continue; const b = new THREE.Box3().setFromObject(a.G); let dentro = 0, fora = 0, perto = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) { dentro++; if (Math.abs(q[0]) > 1 - 2 * (mi + 0.05) || Math.abs(q[1]) > 1 - 2 * (mi + 0.05)) perto++; } else fora++; }
    if (dentro && fora) { res.caixas.push('OVELHA do rebanho FATIADA pela borda do quadro (regras 65/68/181)'); break; }
    if (perto) { res.caixas.push(`OVELHA do rebanho a menos de 5% da borda${mi ? ' interna da moldura' : ''}`); break; } }
  // [revisão 2 · 7] (O3b · regra 35) COLUNA/FILA de 4+ ovelhas ALINHADAS na tela, para qualquer lado que olhem: 4 centros a ≤ 0,2× a distância típica entre vizinhas
  //   de uma reta, cada uma a ≤ 1,6× a típica da seguinte (a coluna de 4–5 da esquerda do 07 da revisão 2) = ERRO
  { const q = REBANHO.filter(a => a.G.visible).map(a => SPx(a.G.position)).filter(s => s[2] < 1 && s[0] > 0 && s[0] < W && s[1] > 0 && s[1] < H);
    if (q.length >= 4) { const nn = q.map((a, i) => Math.min(...q.filter((_, j) => j !== i).map(b => Math.hypot(a[0] - b[0], a[1] - b[1])))).sort((a, b) => a - b), tip = nn[Math.floor(nn.length / 2)];
      let col = null; for (let i = 0; i < q.length && !col; i++) for (let j = 0; j < q.length && !col; j++) { if (i === j) continue; const A = q[i], D = q[j], L = Math.hypot(D[0] - A[0], D[1] - A[1]); if (L < tip || L > 5 * 1.6 * tip) continue;
        const ux = (D[0] - A[0]) / L, uy = (D[1] - A[1]) / L, em = q.map(B => [(B[0] - A[0]) * ux + (B[1] - A[1]) * uy, Math.abs((B[0] - A[0]) * uy - (B[1] - A[1]) * ux)]).filter(([t, d]) => t >= -1 && t <= L + 1 && d <= 0.2 * tip).map(([t]) => t).sort((a, b) => a - b);
        if (em.length >= 4 && em.every((t, k) => k === 0 || t - em[k - 1] <= 1.6 * tip)) col = [A, D, em.length]; }
      if (col) res.caixas.push(`REBANHO em COLUNA (regra 35: ${col[2]} ovelhas alinhadas na tela, de x ${col[0][0].toFixed(0)}, y ${col[0][1].toFixed(0)} a x ${col[1][0].toFixed(0)}, y ${col[1][1].toFixed(0)})`); } }
  // [revisão 2 · a] (P3 · regras 16/102/188) a PEGADA medida no DESENHO: a mão DESENHADA de quem pega (os braços do cartão NESTE quadro, nunca o alvo que o código declarou)
  //   a ≤ 2,5% da largura do ponto da pegada, que é um ponto do DESENHO do objeto (_pega.grip: a lã da barriga da ovelha), enquanto toca ou segura
  if (_pega && (_pega.naMao || _pega.tocando) && _pega.dono && _pose[_pega.dono] && _pose[_pega.dono].arms && cards[_pega.dono].m.visible) { const k = _pega.dono, [u, v] = bracoPos(_pose[k].arms, _pega.lado).mao, h = SPx(poseCartao(k, u, v)), g = SPx(_pega.grip), d = Math.hypot(h[0] - g[0], h[1] - g[1]) / W;
    if (d > 0.025) res.caixas.push(`PEGAR: a mão DESENHADA de ${k} a ${(d * 100).toFixed(1)}% da pegada no desenho de ${_pega.nome} (> 2,5%)`); }
  // [revisão 3 · b] (P3b · regras 16/102) a OVELHA que se MOVE (o corpo anda > 0,5 mm de um quadro para o outro, no mesmo plano) tem APOIO: uma mão DESENHADA a ≤ 2,5%
  //   da ovelha DESENHADA (lã, cabeça, pernas, patas), ou o OMBRO (o corpo a ≤ 3 cm do lugar onde ela descansa nos ombros de quem a carrega), ou o CHÃO/a laje (um casco
  //   à vista a ≤ 3 cm do chão ou do topo da laje). Nada disso = ela FLUTUA
  if (OVELHA_P.G.visible) { const f = Math.round(_t * 30), G = OVELHA_P.G.position.clone(), A = _ovMov[f - 1]; _ovMov[f] = { cena: _cena, G };
    if (A && A.cena === _cena && A.G.distanceTo(G) > 0.0005) { let apoio = null; const fs = ovFormas();
      for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || apoio) continue; const u1 = pxU(k);
        for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, h = SPx(poseCartao(k, u, v)), dm = Math.min(...fs.map(c => Math.hypot(h[0] - c.x, h[1] - c.y) - c.r)) - 19 * u1; if (dm <= 0.025 * W) { apoio = 'mão'; break; } } }
      const ko = (_carrega || _pegaOv || {}).k; if (!apoio && ko && cards[ko].m.visible) { const C = atras(poseCartao(ko, 300 + OMB_DU, OMB_V), OMB_Z); if (G.distanceTo(V3(C.x, C.y - 0.56 * OV_S, C.z)) <= 0.03) apoio = 'ombro'; }
      if (!apoio) for (const p of OVELHA_P.pernas) { if (!p.visible) continue; const y = p.localToWorld(V3(0, -0.37, 0)).y; if (y <= 0.03 || Math.abs(y - LED_H) <= 0.03) { apoio = 'chão'; break; } }
      if (!apoio) res.caixas.push(`OVELHA SEM APOIO: se move sem mão, ombro ou chão (flutua; regras 16/102)`); } }
  // [revisão 2 · b] (V1 · regras 82/96) MÃO ABAIXO DO CINTO na frente do corpo (a VIRILHA): o punho desenhado abaixo do cinto (v > 615) e a menos de 105 px do meio (u 195–405)
  //   por mais de 3 quadros seguidos (0,1 s, regra 82) = ERRO; a ÚNICA exceção é a concha do motor do 05 (Jesus, as duas passagens do pão), até 4 quadros; as DUAS mãos ali juntas (< 110 px) em 2 quadros seguidos = ERRO
  { const f = Math.round(_t * 30); for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.aj > 0.3 || po.sd > 0.3) continue;
      const M = [-1, 1].map(sd => bracoPos(po.arms, sd).mao), z = M.map(([u, v]) => v > 615 && Math.abs(u - 300) < 105), A = _virAnt[k + '|' + (f - 1)], id = k + '|' + f;
      const n = z.map((d, i) => d ? ((A && A.cena === _cena ? A.n[i] : 0) + 1) : 0), j = z[0] && z[1] && Math.abs(M[1][0] - M[0][0]) < 110 ? ((A && A.cena === _cena ? A.j : 0) + 1) : 0;
      _virAnt[id] = { cena: _cena, n, j };
      const conc05 = k === 'jesus' && _cena.startsWith('05') && ((_t >= 11.04 && _t <= 11.43) || (_t >= 12.01 && _t <= 12.40));   /* [revisão 3 · a] a concha do motor no 05 (pão: 11,04–11,43 e 12,01–12,40) leva 4 quadros; só ali */
      n.forEach((c, i) => { if (c > (conc05 ? 4 : 3)) res.caixas.push(`MÃO ${i ? 'direita' : 'esquerda'} de ${k} ABAIXO DO CINTO na frente do corpo (virilha: v ${M[i][1].toFixed(0)}, u ${M[i][0].toFixed(0)}) por ${c} quadros (regras 82/96)`); });
      if (j > 1) res.caixas.push(`MÃOS de ${k} JUNTAS abaixo do cinto (virilha) por ${j} quadros (regras 82/96)`); } }
  // [revisão 2 · c] (V2 · regra 71) PUPILAS NO ALTO do olho (cima > 0,3): com o olho aberto lê como REVIRAR os olhos; o olhar para o alto é a cabeça erguida (ergue)
  for (const [k] of vis) { const po = _pose[k]; if (po && (po.cima || 0) > 0.3) res.caixas.push(`PUPILAS NO ALTO do olho de ${k} (cima ${po.cima.toFixed(2)} > 0,3: revirar os olhos, regra 71)`); }
  // [revisão 2 · c] (V3 · regra 68) CENÁRIO FATIADO: porta, folha ou batente (verga, montantes) cruzando a borda do quadro (a INTERNA da moldura, quando à vista):
  //   ou inteiro dentro ou inteiro fora (a porta e o batente do 15b e do 17 da revisão 2)
  { const e = 1 - 2 * MOLD_IN(); for (const [x, z, w, h, d] of [PORTA_P, PORTA_V, ...BATENTES]) { let a = 9, b = -9, y0 = 9, y1 = -9, atras = false;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [0, h]) { const q = proj(x + sx * w / 2, y, z + sz * (d || 0.05) / 2); if (q[2] >= 1) atras = true; a = Math.min(a, q[0]); b = Math.max(b, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
      if (atras || b < -1 || a > 1 || y1 < -1 || y0 > 1) continue;
      if ((a < -e && b > -e) || (a < e && b > e) || (y0 < -e && y1 > -e) || (y0 < e && y1 > e)) { res.caixas.push(`CENÁRIO FATIADO pela borda${MOLD_IN() ? ' interna da moldura' : ''}: porta/batente em x ${(x - PX).toFixed(2)} (de ${a.toFixed(3)} a ${b.toFixed(3)}; borda ±${e.toFixed(3)}, regra 68)`); break; } } }
  // [revisão 2 · c] (V4 · regras 2/43/160) OBJETO TROCA DE FORMA OU COR NUM QUADRO: as PERNAS da ovelha perdida (as dela ou as PATAS): o número à vista, a cor e a grossura
  //   na tela (raio × fPx / distância) comparados com o quadro anterior do MESMO plano; outra cor, outro número ou grossura × 1,4 (ou ÷ 1,4) de um quadro para o outro = ERRO
  { const f = Math.round(_t * 30), L = []; const mede = (m, r) => { const P = m.getWorldPosition(V3(0, 0, 0)), s = m.getWorldScale(V3(1, 1, 1)); return { cor: m.material.color.getHexString(), g: r * s.x * fPx() / cam.position.distanceTo(P) }; };
    if (OVELHA_P.G.visible) OVELHA_P.pernas.forEach(p => { if (p.visible) L.push(mede(p.children[0], p.children[0].geometry.parameters.radiusTop)); });
    if (PATAS.visible) PATA.forEach(P => { if (P.g.visible) L.push(mede(P.c, P.c.geometry.parameters.radiusTop)); });
    const A = _pernaAnt[f - 1]; _pernaAnt[f] = { cena: _cena, L };
    if (A && A.cena === _cena && (A.L.length || L.length)) { const cA = A.L.map(x => x.cor).sort().join(), cB = L.map(x => x.cor).sort().join(), gA = A.L.reduce((s, x) => s + x.g, 0) / (A.L.length || 1), gB = L.reduce((s, x) => s + x.g, 0) / (L.length || 1);
      if (A.L.length !== L.length) res.caixas.push(`OBJETO TROCA num quadro: as pernas da ovelha de ${A.L.length} para ${L.length} (regras 2/43/160)`);
      else if (cA !== cB) res.caixas.push(`OBJETO TROCA DE COR num quadro: as pernas da ovelha (${cA} → ${cB}, regras 2/43/160)`);
      else if (L.length && (gB / gA > 1.4 || gA / gB > 1.4)) res.caixas.push(`OBJETO TROCA DE FORMA num quadro: a grossura das pernas da ovelha × ${(gB / gA).toFixed(2)} (regras 2/43/160)`); } }
}
const _virAnt = {}, _pernaAnt = {}, _ovMov = {};
// [117 · rev. 1] o raio da câmera até o ponto Wm (a mão desenhada): esc = alguma coisa da banca (tampo, mercadoria, cesto) NA FRENTE; apoio = o tampo logo atrás (≤ 0,25 m)
function raioBanca(Wm) { const alvos = [MESA_RG, CESTO_H.m].filter(visivel), dir = Wm.clone().sub(cam.position), dh = dir.length(); dir.normalize(); const rc = new THREE.Raycaster(cam.position.clone(), dir, 0.05, dh + 0.6);
  const hs = rc.intersectObjects(alvos, true).filter(h => visivel(h.object)); return { esc: hs.some(h => h.distance < dh - 0.02), apoio: hs.some(h => h.distance >= dh - 0.02 && h.distance <= dh + 0.25 && h.object.parent === MESA_RG) }; }
// [117 · rev. 1] o GANHO de luminância da luz do Senhor no quadro já desenhado: desenha de novo sem as peças 'p', compara em blocos de 24 px e desenha de novo com elas
//   (a AUDIT que vem depois lê o quadro normal). Devolve o maior ganho de um bloco (0–255)
function deltaLuz() { const vis = POOLS.p.filter(m => m.visible); if (!vis.length) return 0; const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, B = 24;
  const ler = () => { const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); const nx = Math.floor(w / B), ny = Math.floor(h / B), o = new Float32Array(nx * ny);
    for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) { let sm = 0; for (let y = by * B; y < by * B + B; y += 4) for (let x = bx * B; x < bx * B + B; x += 4) { const i = 4 * (y * w + x); sm += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; } o[by * nx + bx] = sm / ((B / 4) * (B / 4)); } return o; };
  R.render(scene, cam); const com = ler(); vis.forEach(m => m.visible = false); R.render(scene, cam); const sem = ler(); vis.forEach(m => m.visible = true); R.render(scene, cam);
  let g = 0; for (let i = 0; i < com.length; i++) g = Math.max(g, com[i] - sem[i]); return g; }
function auditoria117(res, vis) {
  // [117] regras próprias desta história (Isaías 56,1.6-7), cada uma com o seu caso NO LIMITE em p_teste.js (regra 140)
  const vk = vis.map(([k]) => k), hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), dc = (a, b) => { const A = hx(a), B = hx(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
  // (Q1 · pedido "estrangeiros de vários povos") dois ESTRANGEIROS à vista no mesmo quadro nunca com a mesma cara de povo: pele OU manto a ≥ 40 de distância RGB (variedade
  //   sem estereótipo: o que muda é o tom de pele, a cor da roupa e o pano de cabeça)
  const es = vk.filter(k => /^es\d/.test(k));
  for (let i = 0; i < es.length; i++) for (let j = i + 1; j < es.length; j++) { const A = ELENCO[es[i]], B = ELENCO[es[j]], dp = dc(A.pele, B.pele), dm = dc(A.manto, B.manto);
    if (dp < 40 && dm < 40) res.caixas.push(`ESTRANGEIROS IGUAIS: ${es[i]} e ${es[j]} com pele e manto quase iguais (Δpele ${dp.toFixed(0)}, Δmanto ${dm.toFixed(0)} < 40): não lê "vários povos"`); }
  // (L1 · pedido "Deus só como luz" · rev. 1: mede o PIXEL, regras 42/188) enquanto o Senhor FALA (_luzFala) a presença dele SE VÊ: o quadro é desenhado de novo SEM as
  //   peças de luz do pool 'p' e, em blocos de 24 × 24 px, o maior ganho de luminância que a luz dá sobre o fundo (céu, muro, fachada) é ≥ 40
  if (_luzFala) { const g = deltaLuz(); res.luzDelta = Math.round(g);
    if (g < 40) res.caixas.push(`LUZ DO SENHOR que não se vê enquanto ele fala (ganho máximo ${g.toFixed(1)} de luminância sobre o fundo < 40, regra 42)`); }
  // (F1 · regras 28/198 + pedido) o FEIXE sem dono (pousado no chão) nunca passa ATRÁS DA CABEÇA de ninguém: na tela, o vão entre a coluna (o raio real da peça mais larga)
  //   e o contorno da cabeça desenhada ≥ 1% da largura, em toda altura da cabeça abaixo da ponta de cima do quadro (senão vira auréola/antena)
  if (_feixe && !_feixe.k && _feixe.ms.length) { const F = _feixe, Rt = camR();
    for (const k of vk) { const T = topoCartao(k), Fc = rostoCartao(k), E = poseCartao(k, 476, 300), qf = SPx(Fc), qe = SPx(E), r = Math.abs(qe[0] - qf[0]);
      if (F.ponta > T.y + 0.3) continue;   // a ponta de baixo do feixe ainda acima da cabeça (descendo): a L de 108 cuida
      let rr = 0; for (const m of F.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      if (rr <= 0.02) continue; const A = V3(F.P.x, Fc.y, F.P.z), qa = SPx(A), qr = SPx(A.clone().addScaledVector(Rt, rr)), Rpx = Math.abs(qr[0] - qa[0]);
      if (cam.position.distanceTo(A) < cam.position.distanceTo(Fc)) continue;   // o feixe NA FRENTE: outra regra (W11)
      const vao = Math.abs(qa[0] - qf[0]) - Rpx - r; if (vao < 0.01 * W) { res.caixas.push(`FEIXE atrás da cabeça de ${k} (vão ${(vao / W * 100).toFixed(1)}% < 1%: vira auréola)`); break; } } }
  // (S1 · pedido "guarda o sábado" · rev. 1: mede o DESENHO) o TRABALHO PARA na palavra. A mão desenhada (bracoPos dos ângulos que o cartão desenha) é levada ao mundo e
  //   conferida: (a) VISÍVEL = o raio da câmera até ela não bate em nada da banca (tampo, pães, tigela, uvas, jarra, cesto) antes; (b) APOIADA = no mundo, sobre o tampo (−0,03 a
  //   +0,10 m da superfície, dentro dele ou a ≤ 0,2 m da borda de trás). Até _sabado.solta as DUAS mãos visíveis, apoiadas e a ≤ 2,5% da largura do ponto de apoio; e os dois braços DESENHADOS (ombro →
  //   cotovelo → mão, com a grossura da manga) a ≥ 40 px de desenho um do outro (antebraços em X ou encostados atrás do cesto = ERRO, regras 77/188). De solta + 0,35 s
  //   em diante nenhuma mão a menos de 8% da largura de um ponto de apoio, a não ser CAÍDA ao lado do corpo (v ≥ 670) E visível
  if (_sabado && cards[_sabado.k].m.visible && _pose[_sabado.k]) { const k = _sabado.k, po = _pose[k], qs = [SPx(_sabado.PL), SPx(_sabado.PR)], alvos = [MESA_RG, CESTO_H.m].filter(visivel);
    const raio = raioBanca;
    const seg = (a, b, c, d) => { const ds = (p, q, r) => { const vx = r[0] - q[0], vy = r[1] - q[1], L2 = vx * vx + vy * vy, u = clamp(((p[0] - q[0]) * vx + (p[1] - q[1]) * vy) / (L2 || 1)); return Math.hypot(p[0] - q[0] - u * vx, p[1] - q[1] - u * vy); };
      const cr = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); if (cr(a, b, c) * cr(a, b, d) < 0 && cr(c, d, a) * cr(c, d, b) < 0) return 0; return Math.min(ds(a, c, d), ds(b, c, d), ds(c, a, b), ds(d, a, b)); };
    if (_t < _sabado.solta) { const L = bracoPos(po.arms, -1), R = bracoPos(po.arms, 1); let dmin = 1e9; for (const [a, b] of [[L.sh, L.cot], [L.cot, L.mao]]) for (const [c, d] of [[R.sh, R.cot], [R.cot, R.mao]]) dmin = Math.min(dmin, seg(a, b, c, d));
      if (dmin < 40) res.caixas.push(`SÁBADO: os braços DESENHADOS de ${k} se cruzam/encostam (${dmin.toFixed(0)} px de desenho < 40: antebraços em X, regras 77/188)`); }
    for (const sd of [-1, 1]) { const mv = bracoPos(po.arms, sd).mao, Wm = poseCartao(k, ...mv), h = SPx(Wm), d = Math.min(...qs.map(q => Math.hypot(h[0] - q[0], h[1] - q[1]))) / W, dm = Math.hypot(h[0] - qs[sd < 0 ? 0 : 1][0], h[1] - qs[sd < 0 ? 0 : 1][1]) / W, r = raio(Wm), lado = sd < 0 ? 'esquerda' : 'direita';
      if (_t < _sabado.solta) { if (r.esc) { res.caixas.push(`SÁBADO: a mão ${lado} de ${k} ESCONDIDA atrás da mercadoria antes de "guarda" (sem som lê "abraça o cesto")`); break; }
        const ap = Wm.x > MESA_R.x - 0.95 && Wm.x < MESA_R.x + 0.95 && Wm.z > MESA_R.z - 0.55 && Wm.z < MESA_R.z + 0.35 && Wm.y > MESA_RH - 0.03 && Wm.y < MESA_RH + 0.1;
        if (!ap) { res.caixas.push(`SÁBADO: a mão ${lado} de ${k} não está APOIADA no tampo antes de "guarda" (a mão desenhada, no mundo, a ${(Wm.y - MESA_RH).toFixed(2)} m do tampo, fora da faixa −0,03…+0,10 ou fora dele)`); break; }
        if (dm > 0.025) { res.caixas.push(`SÁBADO: a mão ${lado} de ${k} fora do tampo antes de "guarda" (${(dm * 100).toFixed(1)}% > 2,5%)`); break; } }
      if (_t >= _sabado.solta + 0.35 && d < 0.08 && (mv[1] < 670 || r.esc)) { res.caixas.push(`SÁBADO: a mão ${lado} de ${k} ainda no trabalho depois de "guarda" (${(d * 100).toFixed(1)}% < 8%${r.esc ? ', escondida' : ''})`); break; } } }
  // (A1 · pedido "sacrifícios aceitos no altar" · rev. 1) de _oferta.desde em diante o FEIXE chegou (kd = 1, com a POÇA) AO LADO do altar (o pé a ≤ 1,5 m do centro dele) e,
  //   na tela, a coluna NÃO cruza a oferta: o vão entre a borda da coluna (o raio real na altura da oferta) e a caixa da oferta ≥ 1% da largura (a luz atrás/na oferta lia
  //   como fogo ou fumaça do altar)
  if (_oferta && _t >= _oferta.desde) { const F = _feixe;
    if (!F || F.kd < 0.999 || !POCA_H.visible) res.caixas.push('ALTAR: o feixe não chegou ao altar na palavra "aceitos"');
    else { const bb = new THREE.Box3().setFromObject(OFERTA), C = bb.getCenter(V3(0, 0, 0)), dA = Math.hypot(F.P.x - ALTAR.x, F.P.z - ALTAR.z); let rr = 0;
      for (const m of F.ms) { const hh = 0.5 * m.scale.y, d = (C.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(F.P.x, C.y, F.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(camR(), rr))[0] - qa[0]), xs = [];
      for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) xs.push(SPx(V3(x, y, z))[0]);
      const vao = Math.max(Math.min(...xs) - (qa[0] + Rpx), (qa[0] - Rpx) - Math.max(...xs));
      if (dA > 1.5) res.caixas.push(`ALTAR: o feixe pousou LONGE do altar (${dA.toFixed(2)} m > 1,5)`);
      if (vao < 0.01 * W) res.caixas.push(`ALTAR: a coluna de luz CRUZA a oferta (vão ${(vao / W * 100).toFixed(1)}% < 1%: lê fogo/fumaça do altar)`); } }
  // (C1 · de 108-romanos8-35, aprovada · regra 28) a COR do FEIXE: cada peça com cor (max−min ≥ 25, quente) no material; no eixo, sem estourar (lum < 245) nem cinza; as bordas
  //   fora do eixo (0,35/0,6/0,85 do raio) nunca escurecem o fundo, nunca cinza, nunca mais claras que o eixo, e a luz SOMADA nunca caramelo (ΔG/ΔR ≥ 0,75)
  if (_feixe && _feixe.ms.length && !_semBrilho) { const F = _feixe, base = [255, 236, 170];
    for (const m of F.ms) { const hx2 = m.material.color.getHex(), e = [base[0] * (hx2 >> 16 & 255) / 255, base[1] * (hx2 >> 8 & 255) / 255, base[2] * (hx2 & 255) / 255], mm = Math.max(...e) - Math.min(...e);
      if (mm < 25 || e[0] < e[2]) { res.caixas.push(`COLUNA de luz sem cor no material (RGB ${e.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)} < 25 ou fria): lê fumaça/holofote`); break; } }
    const yT = F.k ? topoCartao(F.k).y : 1.75; let y = Math.max(yT + 0.7, F.ponta + 0.8);
    { let lo = 0, hi = 30; for (let it = 0; it < 30; it++) { const md = (lo + hi) / 2; if (proj(F.P.x, md, F.P.z)[1] > 0.95) hi = md; else lo = md; } if ((y > lo || !F.k) && F.ponta - 0.6 <= lo) y = lo; }   // [117] o feixe SEM dono (pousado longe, atrás de tudo) é medido onde ENTRA no quadro (a 95% do alto: o céu), não na altura de uma cabeça que ele não tem
    const raio = yy => { let r = 0; for (const m of F.ms) { const hh = 0.5 * m.scale.y, d = (yy - m.position.y) / hh; if (Math.abs(d) < 1) r = Math.max(r, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); } return r; };
    if (!F.k) { let rm = 0; for (let yy = F.ponta; yy < y + 2; yy += 0.1) rm = Math.max(rm, raio(yy)); while (y > F.ponta + 0.8 && raio(y) < 0.6 * rm) y -= 0.1; }   // [117] sem dono: se a coluna some (glow) antes do alto do quadro, mede na parte ALTA onde ela ainda tem 60% do raio
    const gl = R.getContext(), lumC = cc => 0.299 * cc[0] + 0.587 * cc[1] + 0.114 * cc[2], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const amostra = (x, yy, n = 8) => { if (x < n || x > W - n - 1 || yy < n || yy > H - n - 1) return null; const bb = new Uint8Array(4 * n * n); gl.readPixels(Math.round(x) - n / 2, Math.round(yy) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); const cc = [0, 0, 0]; for (let i = 0; i < bb.length; i += 4) { cc[0] += bb[i]; cc[1] += bb[i + 1]; cc[2] += bb[i + 2]; } return cc.map(v => v / (n * n)); };
    const tela = yy => { const A = V3(F.P.x, yy, F.P.z), q = proj(A.x, A.y, A.z), R0 = raio(yy); if (R0 <= 0.05 || q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.97) return null;
      const qr = proj(...A.clone().addScaledVector(Rt, R0).toArray()); return { xc: (q[0] + 1) / 2 * W, yc: (q[1] + 1) / 2 * H, Rpx: Math.abs(qr[0] - q[0]) * W / 2, R0 }; };
    const bordas = (L, lum, nome) => { for (const sd of [-1, 1]) { const fundo = amostra(L.xc + sd * 1.6 * L.Rpx, L.yc); if (!fundo) continue;
        for (const kk of [0.35, 0.6, 0.85]) { const cc = amostra(L.xc + sd * kk * L.Rpx, L.yc); if (!cc) continue; const m2 = Math.max(...cc) - Math.min(...cc), l2 = lumC(cc), D = [0, 1, 2].map(i => cc[i] - fundo[i]);
          const escurece = l2 < lumC(fundo) - 4, cinza = m2 < 25 && l2 < 230, clara = lum != null && (l2 > lum + 6 || (l2 >= 250 && m2 < 25)), quente = D[0] >= 4 && cc[0] < 250 && cc[1] < 250 && D[1] / D[0] < 0.75;
          if (escurece || cinza || clara || quente) return `COLUNA de luz com a borda ${escurece ? 'MARROM (escurece o fundo)' : cinza ? 'CINZA' : clara ? 'MAIS CLARA que o eixo / ESTOURADA (tubo de neon)' : `MARROM/CARAMELO (a luz somada é laranja: ΔG/ΔR ${(D[1] / D[0]).toFixed(2)} < 0,75)`} fora do eixo, linha ${nome} (a ${kk} do raio de ${L.Rpx.toFixed(0)} px: RGB ${cc.map(v => v.toFixed(0)).join(',')}, lum ${l2.toFixed(0)} × fundo ${fundo.map(v => v.toFixed(0)).join(',')})`; } }
      return null; };
    const L1 = tela(y); if (L1) { const c = amostra(L1.xc, L1.yc, 12); if (c) { const mm = Math.max(...c) - Math.min(...c), lum = lumC(c); res.colunaCor = c.map(v => Math.round(v)); res.colunaLum = Math.round(lum);
        if (mm < 25 || lum >= 245) res.caixas.push(`COLUNA de luz sem cor no eixo (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)}): lê fumaça/holofote`);
        const r1 = bordas(L1, lum, 'do eixo'); if (r1) res.caixas.push(r1);
        const y2 = yT - 0.5, L2 = F.k && F.ponta < y2 - 0.3 ? tela(y2) : null;   /* a linha dos OMBROS só existe com dono */ if (L2) { const r2 = bordas(L2, null, 'dos ombros'); if (r2) res.caixas.push(r2); } } } }
}

