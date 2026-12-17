// ═════════ [109] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'panico'];
const FERIDA = ['ferida', 'sangue', 'curativo', 'atadura', 'chaga', 'muleta'];   // ('faixa' é o cinto de todos)
// [v110 rev5/6] V8b: a distância (fração da LARGURA da tela) da borda da mão sd de k (punho 19 px) ao pixel mais perto na cor do cabelo/barba no canvas do cartão
//   (± 14 por canal E mais perto da cor do cabelo que do INK: o traço antisserrilhado da mão fica de fora); procura até 3% + folga; nada perto = 1; mão fora do canvas = null
function distBarbaDesenhada(k, sd) { const po = _pose[k] || {}, D = ELENCO[k]; if (!po.arms || !D) return null;
  const cols = [...new Set([D.cabelo, D.barba].filter(Boolean))].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))); if (!cols.length) return null;
  const c = cards[k], q = c.q, s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
  const LIMc = 0.06 * W / Math.max(esc, 1e-3), st = Math.max(1, Math.floor(q)), [u, v] = bracoPos(po.arms, sd).mao, R = LIMc + 19 + 4;
  const x0 = Math.max(0, Math.floor((u - R + 100) * q)), y0 = Math.max(0, Math.floor((v - R) * q)), x1 = Math.min(800 * q, Math.ceil((u + R + 100) * q)), y1 = Math.min(1000 * q, Math.ceil((v + R) * q));
  if (x1 <= x0 || y1 <= y0) return null; const d = c.g.getImageData(x0, y0, x1 - x0, y1 - y0).data, w = x1 - x0; let dmin = 1e9;
  for (let j = 0; j < y1 - y0; j += st) for (let i = 0; i < w; i += st) { const o = (j * w + i) * 4; if (d[o + 3] < 200) continue;
    const dI = (d[o] - 0x24) ** 2 + (d[o + 1] - 0x17) ** 2 + (d[o + 2] - 0x26) ** 2;   // (a distância ao INK #241726: o traço antisserrilhado da própria mão fica de fora)
    if (!cols.some(cc => Math.abs(d[o] - cc[0]) <= 14 && Math.abs(d[o + 1] - cc[1]) <= 14 && Math.abs(d[o + 2] - cc[2]) <= 14 && (d[o] - cc[0]) ** 2 + (d[o + 1] - cc[1]) ** 2 + (d[o + 2] - cc[2]) ** 2 < dI)) continue;
    dmin = Math.min(dmin, Math.hypot((x0 + i) / q - 100 - u, (y0 + j) / q - v) - 19); }
  return dmin > 1e8 ? 1 : dmin * esc / W; }
function auditoria109(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · regras 1/53/57/196 + pedido) SENTADO no capim só com a câmera a ≥ 35° E de TRÊS-QUARTOS (o rosto virado: |look| ≥ 0,3 e |cabeça| ≥ 3); sentado em banco é proibido;
  //   AJOELHADO só com a câmera a ≥ 35° E com as solas à mostra
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) { const a = angCam();
      if (!po.ch) res.caixas.push(`${k} SENTADO em banco (regra 196)`);
      else { if (a < 35) res.caixas.push(`${k} SENTADO no capim com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57/196)`);
        if (Math.abs(po.look || 0) < 0.3 || Math.abs(po.cabeca || 0) < 3) res.caixas.push(`${k} SENTADO de FRENTE para a câmera (regra 196: perfil ou três-quartos)`); } }
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`);
      if (Math.abs(po.look || 0) < 0.3 || Math.abs(po.cabeca || 0) < 3) res.caixas.push(`${k} AJOELHADO de FRENTE para a câmera (regra 196: perfil ou três-quartos)`); } }
  // (V1b · regra 2, de 110) quem AJOELHA desce em rampa: no máximo 0,25 por quadro dentro do plano (nada de saltar de pé para ajoelhado)
  { const aj = {}; for (const k of vk) aj[k] = (_pose[k] || {}).aj || 0;
    if (_ajAnt && Math.abs(_ajAnt.t - _t) < 1e-4) _ajAnt = _ajAnt.ant;   // (a AUDIT confere o mesmo quadro duas vezes: compara sempre com o quadro ANTERIOR)
    const dt = _ajAnt ? _t - _ajAnt.t : 0;   // (a taxa: no máximo 0,25 por quadro de 1/30 s = 7,5 por segundo; vale para qualquer passo da auditoria até 0,12 s)
    if (_ajAnt && _ajAnt.cena === _cena && dt > 0.001 && dt < 0.12) for (const k of vk) if (k in _ajAnt.aj && Math.abs(aj[k] - _ajAnt.aj[k]) / dt > 7.5) res.caixas.push(`${k} AJOELHA sem RAMPA (${_ajAnt.aj[k].toFixed(2)} → ${aj[k].toFixed(2)} num quadro: regra 2)`);
    _ajAnt = { cena: _cena, t: _t, aj, ant: _ajAnt ? { ..._ajAnt, ant: null } : null }; }
  // (V0 · revisões v110/v110-2 · regras 6/52/112) na palavra de um VERBO (VERBOS_AUTO, do _timestamps.json) o plano mostra o SUJEITO dele GRANDE: alguém de SUJ[sujeito]
  //   no _foco com _alt ≥ 0,25 (um plano geral corta ANTES do verbo). "cai a tarde": a luz muda NA palavra (_verboAmb). Um INSERT 2D desenhado só vale se as mãos do
  //   SUJEITO estão nele, se o objeto mede ≥ 10% da TELA (pixels do desenho) e, num verbo com DESTINO (entrega), se o destino aparece e a entrega cai NA palavra
  // (V0f · revisão v110-3) o verbo que DECLARA uma ação (sentar, pegar, comer) só vale se quem faz a ação (no quadro) a COMEÇA dentro da janela da palavra
  //   (sentar: o povo; o mais: o sujeito); a pose confere: quem diz que sentou está descendo 0,15 s depois
  for (const [a, b, vb, suj, , acao] of VERBOS) if (acao && _t >= a && _t <= b) {
    const atores = acao === 'sentar' ? SUJ['todo mundo'] : SUJ[suj], vis_ = atores.filter(k => cards[k].m.visible);
    const decl = acao === 'comer' ? _come.map(c => ({ k: c.k, desde: c.palavra })) : _acao.filter(x => x.tipo === acao);
    const ok = decl.filter(x => vis_.includes(x.k) && x.desde >= a - 0.05 && x.desde <= b);
    if (!ok.length) res.caixas.push(`VERBO "${vb}": a AÇÃO (${acao}) não começa na palavra (${a}–${b}) em ninguém no quadro (${decl.filter(x => vis_.includes(x.k)).map(x => x.k + ' ' + x.desde.toFixed(2)).join(', ') || '—'})`);
    if (acao === 'sentar') for (const x of ok) if (_t > x.desde + 0.15 && !(((_pose[x.k] || {}).aj || 0) > 0.03)) res.caixas.push(`VERBO "${vb}": ${x.k} declara sentar em ${x.desde.toFixed(2)} e continua em pé`); }
  for (const [a, b, vb, suj, dest] of VERBOS) if (_t >= a && _t <= b) { let erro = null;
    if (suj === 'tarde') { if (_verboAmb !== 'tarde') erro = 'a luz não muda na palavra'; }
    else if (_insert) { const I = _ins2d;
      if (!I) erro = 'INSERT sem desenho 2D (zoom do cartão: regra 177)';
      else if (!SUJ[suj].some(k => I.maos.includes(k))) erro = `INSERT sem as mãos do sujeito (${suj})`;
      else if (!(I.objH / 1920 >= 0.10)) erro = `INSERT com o objeto a ${(I.objH / 19.2).toFixed(1)}% da tela (< 10%)`;
      else if (dest && !I.maos.includes(dest)) erro = `INSERT sem o DESTINO (${dest}) de "${vb}"`;
      else if (dest && !(I.tToque >= a - 0.05 && I.tToque <= b + 0.05)) erro = `a ENTREGA encosta em ${I.tToque.toFixed(2)} s, fora da palavra (${a}–${b}: regras 32/40/47)`; }
    else if (!(_alt >= 0.25)) erro = `_alt ${_alt}: precisa ≥ 0,25`;
    else if (!_foco.some(k => SUJ[suj].includes(k))) erro = `o _foco (${_foco.join('/') || '—'}) não é o SUJEITO (${suj})`;
    if (erro) res.caixas.push(`VERBO "${vb}" (${suj}): ${erro}`); }
  // (V0b · revisão v110-2 · regra 8) o OBJETO-CHAVE medido certo: a altura na TELA é (y1 − y0) / 2 em NDC (altObj); medida por função só no insert 2D (pixels / 1920)
  //   ou com a lista de malhas junto (_obj[2]) para conferir
  if (_obj && typeof _obj[1] === 'function' && !(_insert && _ins2d)) { const f = _obj[1](), m = _obj[2] ? altObj(_obj[2]) : null;
    if (m === null) res.caixas.push(`OBJETO-CHAVE ${_obj[0]} medido por função sem as malhas para conferir`);
    else if (Math.abs(f - m) > 0.015) res.caixas.push(`OBJETO-CHAVE ${_obj[0]} mal medido: ${(f * 100).toFixed(1)}% ≠ ${(m * 100).toFixed(1)}% na tela (NDC sem /2?)`); }
  // (V0c · regras 113/151 · revisão v110-2) _grupo de MULTIDÃO (povo, galera, todo mundo, homens, mulheres…) pede ≥ 3 pessoas inteiras; discípulos também ≥ 3
  if (_grupo && _grupo.n < 3) res.caixas.push(`GRUPO "${_grupo.nome}" com mínimo ${_grupo.n} (< 3: regras 113/151)`);
  // (V0d · regra 71) olhar para o alto = ERGUER a cabeça (ergue), pupilas no centro: pupilas no alto (cima) leem como "revirar os olhos"
  for (const k of vk) { const po = _pose[k] || {}; if ((po.cima || 0) > 0.3) res.caixas.push(`${k} com as PUPILAS no alto (cima ${po.cima.toFixed(2)}: revirar os olhos, regra 71)`); }
  // (V0e · regra 177) no insert 2D a mão de quem DÁ fica encostada no objeto em todo quadro até o pouso
  if (_insert && _ins2d) for (const [quem, d] of _ins2d.contato) if (d > 30) res.caixas.push(`INSERT: a mão de ${quem} solta do pão (${d.toFixed(0)} px: regra 177)`);
  // (V0g · revisão v110-4 · regras 4/133/197) MÃO COM OBJETO NO QUADRIL: a mão que SEGURA algo (registrada em _segura) na altura do quadril (v 560–700), de quem está de pé,
  //   com o braço DOBRADO (o cotovelo > 45 px fora da reta ombro–mão, para fora ou para dentro: lê mão na cintura; o braço reto caído na frente, como o cesto baixo, passa) = ERRO (a regra Q da base deixava passar a mão com objeto; o 17b da rev3 tinha isso o plano todo)
  for (const k of vk) { const po = _pose[k] || {}; if (!po.arms || po.luz || (po.aj || 0) > 0.3 || (po.sd || 0) > 0.3) continue;
    for (const sd of [-1, 1]) { if (!_segura.some(sg => sg.dono === k && sg.sd === sd)) continue; const b = bracoPos(po.arms, sd);
      const dx = b.mao[0] - b.sh[0], dy = b.mao[1] - b.sh[1], L = Math.hypot(dx, dy) || 1, desvio = ((b.cot[0] - b.sh[0]) * dy - (b.cot[1] - b.sh[1]) * dx) / L * sd;   // (o cotovelo FORA da reta ombro–mão: o braço em "<")
      if (b.mao[1] > 560 && b.mao[1] < 700 && Math.abs(desvio) > 45) res.caixas.push(`MÃO COM OBJETO NO QUADRIL: ${k} ${sd < 0 ? 'esquerda' : 'direita'} (mão v ${b.mao[1].toFixed(0)}, braço DOBRADO: cotovelo ${Math.abs(desvio).toFixed(0)} px ${desvio > 0 ? 'para fora' : 'para dentro'} da reta ombro–mão)`); } }
  // (V0h · revisão v110-4 · regras 32/107/121) ENTREGA DE MÃO EM MÃO: da saída até logo depois da palavra o objeto aparece GRANDE (≥ 10% da altura da tela); pequeno, ele
  //   some entre as duas mãos e a passagem lê APERTO DE MÃO = ERRO
  if (_dar && _dar.recebe && _dar.obj && _t >= _dar.desde && _t <= _dar.palavra + 0.1) { const h = altObj([_dar.obj]);
    if (!(h >= 0.10)) res.caixas.push(`ENTREGA de mão em mão com ${_dar.nome} escondido entre as mãos (${(h * 100).toFixed(1)}% da tela < 10%: lê aperto de mão)`); }
  if (_insert && _ins2d && _ins2d.tToque && !(_ins2d.objH / 1920 >= 0.10)) res.caixas.push(`ENTREGA no insert com o objeto a ${(_ins2d.objH / 19.2).toFixed(1)}% da tela (< 10%)`);
  // (V8b · revisão v110-5 · regras 107/199) com o QUEIXO ERGUIDO (queixo < 0) a elipse modelada da V8 sobe mais que o desenho: mede a mão contra o CABELO/BARBA DESENHADOS
  //   (os pixels do canvas do cartão na cor do cabelo/barba, ± 14 por canal: o traço INK fica de fora); a borda da mão (punho 19 px) a < 3% da largura na tela = ERRO
  for (const k of vk) { const po = _pose[k] || {}; if (!po.arms || po.luz || !ELENCO[k] || !((po.queixo || 0) < -0.01)) continue;
    for (const sd of [-1, 1]) { const dp = distBarbaDesenhada(k, sd); if (dp !== null && dp < 0.03) res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(Math.max(0, dp) * 100).toFixed(1)}% do CABELO/BARBA DESENHADOS (queixo ${(po.queixo).toFixed(2)}; < 3%: lê coçar/segurar a barba)`); } }
  // (V2 · regra 20) NENHUMA LETRA: carta, rolo ou pergaminho na mão de ninguém
  for (const k of vk) { const po = _pose[k] || {}; if (po.carta || po.rolo) res.caixas.push(`${k} com carta/rolo (letra proibida)`); }
  // (V3 · regras 134/179 + pedido) a CONTA na palavra: "cinco pães e dois peixes" (32,56–33,6) e "doze cestos" (50,72–51,2) com _conta ligada e o número certo
  for (const [a, b, nome, n] of [[32.56, 33.6, 'pães', 5], [33.36, 33.6, 'peixes', 2], [50.72, 51.2, 'cestos', 12]]) if (_t >= a && _t <= b) {
    const c = _conta.find(c => c.nome === nome); if (!c) res.caixas.push(`CONTA "${nome}" sem _conta na palavra`); else if (c.n !== n || c.objs.length !== n) res.caixas.push(`CONTA "${nome}" com ${c.objs.length} (precisa de ${n})`); }
  // (V3b · pedido) os PEIXES só ASSADOS e DENTRO do cesto (nenhum peixe vivo, solto ou sendo morto): cada peixe visível dentro da caixa do cesto na tela
  for (const A of PEIXES2) if (visivel(A.m)) { const c = caixaTela([CESTO5.m]), p = caixaTela([A.m]);
    if (!c || !CESTO5.m.visible) res.caixas.push('PEIXE sem o cesto (só assado, no cesto)');
    else if (p && (p.x0 < c.x0 - 0.02 || p.x1 > c.x1 + 0.02 || p.y0 < c.y0 - 0.06 || p.y1 > c.y1 + 0.02)) res.caixas.push('PEIXE fora do cesto'); }
  // (V4 · regras 20/28/198) Deus só como LUZ e só em "abençoa" (41,84–43,10); acesa, PRESA ao cartão de Jesus NESTE quadro (≤ 0,8 m no chão)
  const luzOn = ['p', 'e'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) || CILS.some(C => C.G.visible && C.o > 0.02);
  if (luzOn && (_t < 41.84 || _t > 43.10)) res.caixas.push('LUZ DIVINA fora de "abençoa"');
  if (luzOn) { if (!cards.jesus.m.visible) res.caixas.push('LUZ DIVINA sem Jesus no quadro');
    else { const P = cards.jesus.m.position, longe = Q => Math.hypot(Q.x - P.x, Q.z - P.z) > 0.8;
      if (CILS.some(C => C.G.visible && C.o > 0.02 && longe(C.G.position))) res.caixas.push('COLUNA de luz longe de Jesus (posta com a posição de outro quadro: regra 198)');
      if (POOLS.p.some(m => m.visible && m.material.opacity > 0.02 && longe(m.position))) res.caixas.push('CONTRALUZ longe de Jesus (regra 198)'); } }
  // (V5 · pedido "cura sem ferida" + regras 13/194/198) o brilho da CURA só no plano 06, preso ao doente (≤ 0,4 m), ATRÁS do cartão dele (nunca no rosto);
  //   o doente sem ferida, sangue, faixa nem muleta; a cor do cartão nunca muda (a COR DO ROSTO já é a regra 194)
  const cura = POOLS.q.filter(m => m.visible && m.material.opacity > 0.02 && m.userData.dono === 'doente');
  if (cura.length && !_cena.startsWith('06')) res.caixas.push('LUZ DA CURA fora do plano da cura');
  for (const m of cura) { const P = cards.doente.m.position; if (Math.hypot(m.position.x - P.x, m.position.z - P.z) > 0.4) res.caixas.push('LUZ DA CURA longe do doente (regra 198)');
    else { const fw = cam.getWorldDirection(new THREE.Vector3()), C0 = poseCartao('doente', 300, 600); if (m.position.clone().sub(cam.position).dot(fw) < C0.clone().sub(cam.position).dot(fw) + 0.05) { res.caixas.push('LUZ DA CURA na FRENTE do doente (no rosto: regras 13/194)'); break; } } }
  if (vk.includes('doente')) { const D = ELENCO.doente, po = _pose.doente || {}; if (FERIDA.some(f => D[f] || po[f])) res.caixas.push('DOENTE com ferida/sangue/atadura (cura só por gesto e luz)'); }
  // (V7 · tom) Jesus nunca com cara de raiva; os discípulos PREOCUPADOS nunca sorriem (8, 9 e 12)
  for (const k of vk) { const e = (_pose[k] || {}).e; if (k === 'jesus' && RAIVA.includes(e)) res.caixas.push(`JESUS com cara de raiva ('${e}')`);
    if (_preocupa && DISC.includes(k) && FAMILIA(e) === 'alegre') res.caixas.push(`${k} sorri preocupado ('${e}')`); }
  // (V11 · pedido "todo mundo come") quem COME está sentado no capim (chão inteiro) e com o pão na mão
  for (const k of _comem) { const po = _pose[k] || {}; if (!cards[k].m.visible) continue;
    if ((po.aj || 0) < 0.99) res.caixas.push(`${k} come sem estar sentado (ajoelhado na relva)`);
    if (!po.segura && !_segura.some(s => s.dono === k)) res.caixas.push(`${k} come sem pão na mão`);   // (V12 · regra 32, de 107) "COME": o pão chega à BOCA na palavra (± 0,08 s; o braço por cima do rosto, o queixo baixo) e depois aparece MORDIDO
  for (const c of _come) { if (!cards[c.k].m.visible) continue; const po = _pose[c.k] || {}, [u, v] = bracoPos(po.arms, 1).mao, bv = BOCA_UV[1] + deslCabeca(po);
    if (Math.abs(_t - c.palavra) < 0.08 && (Math.hypot(u - BOCA_UV[0], v - 22 - bv) > 25 || (po.queixo || 0) < 0.2 || po.frente !== 'd')) res.caixas.push(`COME: o pão de ${c.k} longe da boca na palavra (u ${u.toFixed(0)}, v ${(v - 22).toFixed(0)}; boca em v ${bv.toFixed(0)})`);
    if (_t >= c.palavra + 0.1 && !po.paoMordido) res.caixas.push(`COME: o pão de ${c.k} sem a MORDIDA depois da palavra`);
    if (!po.paoMao) res.caixas.push(`COME: ${c.k} sem o pão na mão`); }
  // (V13 · regra 156 · revisão v110-3) o plano FINAL traz TODOS os que apareceram nos CLOSES (planos com _alt ≥ 0,25): a lista é medida renderizando o começo, o meio e o
  //   fim de cada close (uma vez só) e conferida contra quem está VISÍVEL no final (o filtro de quem cabe no quadro não esconde a falta)
  if (_cena.startsWith('24')) { const t0 = _t;
    if (!_vistosClose) { const vs = new Set(); for (let i = 0; i < CORTES.length; i++) { const a = CORTES[i], b = CORTES[i + 1] || DUR; if (a >= CORTES[CORTES.length - 1]) break;
        for (const tt of [a + 0.08, (a + b) / 2, b - 0.08]) { render(tt); if (_alt >= 0.25 && !_insert) for (const k of Object.keys(cards)) if (cards[k].m.visible) vs.add(k); } }
      _vistosClose = vs; render(t0); }
    const falta = [..._vistosClose].filter(k => !cards[k].m.visible);
    if (falta.length) res.caixas.push(`FINAL sem quem apareceu nos closes: ${falta.join(', ')} (regra 156)`); }
}
