// ═════════ [099] AUDIT herdada da 099 (o que vale aqui: fogo longe e pequeno, anjo sem orelhas, parábola só na moldura, o 'não') (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
let _saiAnt = {};
const lumH = hx => 0.299 * (hx >> 16 & 255) + 0.587 * (hx >> 8 & 255) + 0.114 * (hx & 255);
// (a lista PARABOLA desta história fica em [104] posições)
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'choque', 'falaChoque', 'panico'];
function auditoria099(res, vis) {
  const vk = vis.map(([k]) => k);
  // (Z1 · regra 107 + pedido) TRIGO × JOIO distinguíveis: com as espigas e os grãos à vista, a cabeça do trigo e a do joio com ≥ 40 de diferença de luminância
  if (_campo && J_E.visible && _campo.espiga > 0.5 && _campo.graos > 0.5) { const d = Math.abs(lumH(_campo.cabT) - lumH(_campo.cabJ)); if (d < 40) res.caixas.push(`TRIGO e JOIO iguais na tela (Δ luminância das cabeças ${d.toFixed(0)} < 40)`); }
  for (const [T, J] of [[TRIGO_X, JOIO_X], [TRIGO_X2, JOIO_X2]]) if (visivel(T) && visivel(J) && T.userData.e.visible && J.userData.e.visible) { const d = Math.abs(lumH(T.userData.e.material.color.getHex()) - lumH(J.userData.e.material.color.getHex()));
    if (d < 40) res.caixas.push(`TRIGO e JOIO (espécimes) iguais na tela (Δ ${d.toFixed(0)} < 40)`); }
  // (Z2 · conteúdo) o INIMIGO é um vulto discreto: rosto sem raiva nem susto, nada na mão (nem dedo apontado, cajado ou lança)
  if (vk.includes('inimigo')) { const po = _pose.inimigo || {}; if (RAIVA.includes(po.e)) res.caixas.push(`INIMIGO com rosto ameaçador ('${po.e}')`);
    if (po.dedo || po.cajado || po.lanca) res.caixas.push('INIMIGO com algo na mão (dedo/cajado/lança): sem arma nem ameaça'); }
  // (Z3 · conteúdo) FOGO só LONGE e PEQUENO: ninguém (nenhum cartão) a menos de 15 m da fogueira; a chama com ≤ 6% da altura do quadro
  if (visivel(FOGO)) { for (const k of vk) { const d = cards[k].m.position.distanceTo(FOGO.position); if (d < 15) res.caixas.push(`FOGO perto de ${k} (${d.toFixed(1)} m < 15)`); }
    const a = altObj(CHAMAS); if (a > 0.06) res.caixas.push(`FOGO grande demais (${(a * 100).toFixed(1)}% da altura > 6%)`); }
  // (Z4 · regras 46/16) o FERMENTO: na mão (pega a ≤ 2,5%), caindo na gamela ou dentro dela — nunca parado no ar
  if (visivel(FERM) && !_segura.some(s => s.nome === 'fermento')) { const Pf = GAM.position.clone().add(V3(0.02, 0.105, 0.03)), d = FERM.position.distanceTo(Pf);
    if (d > 0.06 && !(_t > 43.5 && _t < 43.75)) res.caixas.push(`FERMENTO solto no ar (${(d * 100).toFixed(0)} cm da gamela, sem mão)`); }
  // (Z5 · regras 21/47) a MULHER sem nada de sensual: nem bico, nem olhar de canto, nem sobrancelha assimétrica
  if (vk.includes('mulher') && CARINHO_PROIBIDO.includes((_pose.mulher || {}).e)) res.caixas.push(`MULHER com a expressão '${_pose.mulher.e}' (proibida: lição 047)`);
  // (Z6 · regras 20/79) ANJO = silhueta de LUZ, sem rosto e SEM as orelhas do cartão
  for (const k of vk) { const po = _pose[k] || {}; if (po.luz && !po.semOrelhas) res.caixas.push(`ANJO ${k} com as orelhas do cartão (regra 79)`); }
  // (Z7 · regra 59) a parábola (o dono, os servos, o inimigo, a mulher, os anjos) só DENTRO da moldura dourada; Jesus, o que conta, sempre fora dela
  if (vk.some(k => PARABOLA.includes(k)) && !MOLDURA.visible) res.caixas.push('PARÁBOLA sem a moldura dourada (regra 59)');
  if (vk.includes('jesus') && MOLDURA.visible) res.caixas.push('JESUS dentro da moldura da parábola');
  // (Z8 · regras 112/169) a SEMENTE que caiu fica NO CHÃO (nunca parada no ar depois do pouso)
  for (const s of _sems) if (s.chao && s.m.position.y > 0.07) { res.caixas.push(`SEMENTE parada no ar (${s.m.position.y.toFixed(2)} m)`); break; }
  // (Z9 · regra 186) o PÁSSARO-símbolo de PERFIL: o eixo do corpo (bico → rabo) quase paralelo à tela (≤ 35° de profundidade)
  for (const Pb of _passaros) { if (!visivel(Pb)) continue; const ax = V3(1, 0, 0).applyQuaternion(Pb.getWorldQuaternion(new THREE.Quaternion())), v = cam.position.clone().sub(Pb.getWorldPosition(new THREE.Vector3())).normalize(), a = Math.asin(Math.min(1, Math.abs(ax.dot(v)))) * 180 / Math.PI;
    if (a > 35) { res.caixas.push(`PÁSSARO de frente/de costas (${a.toFixed(0)}° > 35°: perde a silhueta, regra 186)`); break; } }
  // (Z11 · v100 rev, regras 3/4/82/183) o 'NÃO' do dono: a palma aberta à frente do PEITO (u 235–400), a ≥ 2/3 do cinto (v 610) ao queixo (v 430)
  if (_nao && cards[_nao.k].m.visible) { const po = _pose[_nao.k], [u, v] = bracoPos(po.arms, _nao.sd).mao, fr = (610 - v) / (610 - (430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0)));
    if (!po.palmas) res.caixas.push(`NÃO de ${_nao.k} sem a palma aberta`);
    if (u < 235 || u > 400 || fr < 2 / 3) res.caixas.push(`NÃO de ${_nao.k} fora do peito (u ${u.toFixed(0)}, ${fr.toFixed(2)} do cinto ao queixo < 2/3)`); }
  // (Z12 · v100 rev) nenhum PÉ de trigo/joio entre a câmera e a MÃO do gesto (a mão que fala, segura ou diz "não"): pé a < 8 cm do raio câmera → mão e mais alto que o raio ali
  if (_maoGesto && _campo && cards[_maoGesto.k].m.visible && _pose[_maoGesto.k]) { const H = maoW(_maoGesto.k, _maoGesto.sd), qh = proj(H.x, H.y, H.z), dH = cam.position.distanceTo(H); let hit = null; const [uM, vM] = bracoPos(_pose[_maoGesto.k].arms, _maoGesto.sd).mao, E = poseCartao(_maoGesto.k, uM + 40, vM), rM = Math.abs(proj(E.x, E.y, E.z)[0] - qh[0]) * W / 2;   /* a palma inteira (≈ 40 px do desenho para cada lado) */
    // pela TELA: um pé mais perto da câmera que a mão, com a haste passando a < 3% da largura da mão e o topo acima dela, esconde a mão
    for (const [L, g] of [[PL_T, _campo.gT], [PL_J, _campo.gJ]]) { if (g < 0.01) continue; for (const [x, z, h] of L) { if (_campo.fora && _campo.fora(x, z)) continue; const P = V3(x, Math.min(H.y, 0.03 + g * h), z); if (cam.position.distanceTo(P) > dH - 0.03) continue;   /* a profundidade medida na altura da mão */
      const qb = proj(x, 0.03, z), qt = proj(x, 0.03 + g * h * 1.02, z); if (qb[2] >= 1 || qt[2] >= 1) continue; if (Math.abs(qt[0] - qh[0]) * W / 2 < rM + 0.03 * W && qt[1] > qh[1] - 0.01 && qb[1] < qh[1]) { hit = [x, z]; break; } } if (hit) break; }
    if (hit) res.caixas.push(`PLANTA na frente da mão de ${_maoGesto.k} (pé em ${hit[0].toFixed(2)}, ${hit[1].toFixed(2)})`); }
  // (Z13 · v100 rev, regras 27/107) a semente de MOSTARDA é MENOR que as pedrinhas em volta (senão lê como moeda ou bola)
  if (visivel(SEM_M)) { const rS = 0.0028 * SEM_M.scale.x, rP = Math.min(...PEDRINHAS); if (rS >= rP) res.caixas.push(`SEMENTE de mostarda maior que as pedrinhas (${(rS * 2000).toFixed(1)} mm ≥ ${(rP * 2000).toFixed(1)} mm)`); }
  // (Z14 · v100 rev, regras 113/156) a MULTIDÃO é o MESMO elenco nos planos 01 e 19 (nenhuma pessoa a mais, a menos ou trocada)
  if (_mult) { const v = vk.filter(k => k !== 'jesus').sort().join(','), e = [...MULT].sort().join(','); if (v !== e) res.caixas.push(`ELENCO da multidão diferente do plano 01 ([${v}] ≠ [${e}])`); }
  // (Z15 · v100 rev) quem SAI pela borda (_sai) só anda para FORA: o x na tela nunca volta
  if (_sai && _partida) { for (const k of _sai.ks) { const x = _partida[k]; if (x === undefined) continue; const a = _saiAnt[k];
    if (a && Math.abs(_t - a.t) <= 0.001) { if (a.err) res.caixas.push(a.err); continue; }   /* o AUDIT roda a auditoria duas vezes no mesmo t: repete o resultado */
    const err = a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04 && x < a.x - 1e-4 ? `SAÍDA: ${k} volta para dentro` : null; if (err) res.caixas.push(err); _saiAnt[k] = { t: _t, cena: _cena, x, err }; } }
  // (Z10 · regras 13/194) quem BRILHA como o sol: o brilho atrás do cartão (Q3) e a cor do rosto constante (checaCor) — e o brilho NUNCA acima da cabeça (auréola) já no bloco [055]
}

