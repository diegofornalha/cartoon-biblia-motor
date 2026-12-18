  // [130] efeitos presos a cartões (o feixe de luz, o contraluz, a poça nos pés) são POSTOS DEPOIS do P_ do quadro (W11 / regra 198): nada usa a posição de outro quadro
  for (const k of LEP) panoNaCabeca(k, t);   // o pano (capuz) de cada leproso neste quadro: função SÓ do tempo (o mesmo figurino em todo plano)
  const g3 = (p = {}, posFn = null, base = {}) => grp(GRUPO, p, base, posFn);
  // os leprosos (o subconjunto LL) com o rosto do estado de cura de cada um (pano, cabeça baixa → erguida e alegre); p[k] por cima
  const gL = (ks, p = {}, posFn = null, base = {}) => { const LL = Object.fromEntries(ks.map(k => [k, LP0[k]]));
    const pp = Object.fromEntries(ks.map(k => [k, { ...rostoLep(k, t), ...(p[k] || {}) }])); return grp(LL, pp, base, posFn); };
  const posLep = (k, tt) => [k === 'sam' ? xSam(tt) : xLep(k, tt), LP0[k][1]];
  const walkL = (k, tt, ph) => { const andando = tt >= TWk(k) && !(k === 'sam' && tt >= SAM_PARA && tt < SAM_VOLTA); if (!andando) return {};
    const a = k === 'sam' && tt >= 26.2 && tt < SAM_PARA ? 1 - ease(tt, 26.2, SAM_PARA) : ease(tt, TWk(k), TWk(k) + 0.2); return andaK(tt, ph, Math.max(a, 0.002)); };
  const PH = { sam: 0, lp4: 1.9, lp1: 0.7, lp6: 2.6, lp3: 1.2, lp7: 0.4, lp5: 2.2, lp8: 1.5, lp2: 0.9, lp9: 2.9 };
  const camPan = (a, b, al0, vx, yaw, d, dy, fov) => { const f = tt => { const al = [al0[0] + vx * (tt - a), al0[1], al0[2]]; camAt(pos(al, yaw, d, dy), al, fov, false); }; f(t); _camSpec = { a, b, f }; };
  if (t < 2.44) {
    // ——— 01 · "jesus tá só seguindo viagem pra jerusalém,": o CAMPO (o monte de 099: capim, oliveiras, morros) — o ABERTO que só SITUA: Jesus e os dois discípulos andam
    //      da ESQUERDA para a DIREITA (o sentido da história inteira: N1), em profundidades diferentes; a câmera vai MAIS DEVAGAR que eles (0,45 m/s × 0,93 m/s) ———
    _cena = '01 viagem'; _foco = ['jesus', 'd3', 'd4']; _alt = 0.20; _dirKey = 'segue';
    amb('campoV');
    const xm = tt => MX - 3.0 + 0.93 * tt, LL = { jesus: [MX, 2.6], d3: [MX, 2.1], d4: [MX, 3.1] }, DX = { jesus: 0, d3: -0.95, d4: -1.85 };
    camPan(0, 2.44, [MX - 3.4, 0.95, 2.6], 0.45, 0, 11.0, 0.4, 40);
    grp(LL, { jesus: { e: 'serenoN', look: 0.35, ...andaK(t, 0, 1) }, d3: { e: 'alegre', look: 0.4, ...andaK(t, 1.3, 1) }, d4: { e: 'serenoN', look: 0.4, ...andaK(t, 2.1, 1) } }, {}, (k, tt) => [xm(tt) + DX[k], LL[k][1]]);
    _anda130 = { ks: ['jesus', 'd3', 'd4'], dir: 1 };
    _grupo = { nome: 'jesus e os discípulos', ks: ['jesus', 'd3', 'd4'], n: 3 };
  } else if (t < 6.19) {
    // ——— 02 · "atravessando ali entre a galileia e a samaria, vida andando normal.": o mesmo caminho, mais perto e de outro ângulo (3/4 pela direita: nada de jump cut);
    //      conversam andando, tranquilos; a câmera continua mais lenta que eles ———
    _cena = '02 atravessando'; _foco = ['jesus', 'd3', 'd4']; _alt = 0.22; _dirKey = 'segue';
    amb('campoV');
    const xm = tt => MX - 3.0 + 0.93 * tt, LL = { jesus: [MX, 2.6], d3: [MX, 2.1], d4: [MX, 3.1] }, DX = { jesus: 0, d3: -0.95, d4: -1.85 };
    camPan(2.44, 6.19, [MX - 1.38, 0.95, 2.6], 0.78, 16, 9.4, 0.45, 40);   // (0,86 m/s: mais lenta que eles, 0,93)
    grp(LL, { jesus: { e: 'serenoN', look: -0.4, cabeca: -2, ...andaK(t, 0, 1) }, d3: { e: t < 4.4 ? fA(2.6, 4.3) : 'alegre', look: 0.4, ...andaK(t, 1.3, 1) }, d4: { e: 'serenoN', look: 0.4, ...andaK(t, 2.1, 1) } }, {}, (k, tt) => [xm(tt) + DX[k], LL[k][1]]);
    _falam.push('d3');
    _anda130 = { ks: ['jesus', 'd3', 'd4'], dir: 1 };
    _grupo = { nome: 'os três no caminho', ks: ['jesus', 'd3', 'd4'], n: 3 };
  } else if (t < 7.73) {
    // ——— 03 · "aí ele entra numa aldeia e": a ALDEIA (a rua de 110/119/124: a casa de barro e a muralha ao fundo); câmera FIXA; Jesus chega pela esquerda, à frente,
    //      e PARA em J (as pernas se juntam a ≥ 0,55 m/s: regra 2); os discípulos atrás ———
    _cena = '03 aldeia'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'segue';
    amb('cafar');
    const al = [RX - 0.6, 1.0, -0.2]; camMove(t, 6.19, 7.73, pos(al, -30, 10.7, 0.7), pos(al, -29, 10.6, 0.7), al, al, 34);   // [revisão v131] FIXA, de frente: Jesus E os dois discípulos inteiros no quadro (nada de sumir: regra 113)
    const anda = 1 - ease(t, 6.65, 6.95), w = ph => andaK(t, ph, anda);
    g3({ jesus: { e: 'serenoN', look: lerp(0.35, 0.55, ease(t, 7.0, 7.4)), cabeca: 3 * ease(t, 7.0, 7.4), ...w(0) }, d3: { e: 'alegre', look: 0.4, ...w(1.3) }, d4: { e: 'serenoN', look: 0.4, ...w(2.1) } },
      (k, tt) => [GRUPO[k][0] + andouJ(tt), GRUPO[k][1] + ANDA_Z[k]]);
    _anda130 = t < 6.93 ? { ks: ['jesus', 'd3', 'd4'], dir: 1 } : null;
    _grupo = { nome: 'os três chegam', ks: ['jesus', 'd3', 'd4'], n: 3 };
  } else if (t < 10.18) {
    // ——— 04 · "de longe, aparecem dez leprosos parados lá,": o ABERTO do alto, na diagonal da estrada: os DEZ parados, LONGE de Jesus, em QUATRO grupinhos soltos
    //      (2 + 3 + 3 + 2, em duas faixas de profundidade: nada de fileira, regra 35); cada um inteiro e com as cabeças separadas (a CONTA da palavra "dez": D1);
    //      o pano cinza na cabeça, a cabeça baixa; em 9,6 erguem o rosto para Jesus (à esquerda) ———
    _cena = '04 dez'; _foco = [...LEP]; _alt = 0.10; _insert = false; _aberto = true;   // (o aberto dos DEZ inteiros: o de trás tem ~11% da altura)
    amb('cafar');
    const al = [RX + 11.73, 0.8, -0.13]; camMove(t, 7.73, 10.18, pos(al, -68.6, 10.2, 7.3), pos(al, -68.3, 10.1, 7.25), al, al, 44);   // do ALTO, de trás de Jesus (da esquerda): a fila de grupinhos sobe na diagonal da tela
    const ke = ease(t, 9.55, 10.0);
    gL(LEP, Object.fromEntries(LEP.map(k => [k, { queixo: lerp(0.32, 0.08, ke), look: -0.45 * ke, ...(t > 9.75 ? { e: 'choque' } : {}), ...ORA_B }])));   // (as mãos juntas, baixas, diante do corpo: nenhuma mão encosta no vizinho)
    _conta10 = { ks: [...LEP], a: 8.67, b: 8.85 };
    _grupo = { nome: 'os dez', ks: [...LEP], n: 10 };
  } else if (t < 12.32) {
    // ——— 05 · "gritando tipo: 'jesus,": o grupinho do meio (lp1, lp6, lp3) de perto, PARADO; gritam para Jesus (à esquerda, longe) com os olhos de choque e a boca aberta
    //      (regra 36: clamor, nunca sorriso), a mão esquerda estendida para ele, o cotovelo baixo ———
    _cena = '05 gritando'; _foco = ['lp1', 'lp6', 'lp3']; _alt = 0.26;
    amb('cafar');
    const al = [RX + 11.75, 1.0, 0.55]; camMove(t, 10.18, 12.32, pos(al, 28, 7.5, 0.5), pos(al, 27, 7.35, 0.5), al, al, 40);   // (3/4 pela direita: os rostos virados para Jesus, à esquerda)
    const fr = (k, a, d) => ({ e: fala(t, a, 12.2, 'falaChoque', 'choque'), look: -0.5, queixo: 0.06, ...retaIK(ORA_B, ALCANCA_E, ease(t, d, d + 0.4)) });   // (das mãos juntas do 04: a pose não salta no corte)
    gL(['lp1', 'lp6', 'lp3'], { lp1: fr('lp1', 10.3, 10.35), lp6: fr('lp6', 10.45, 10.5), lp3: fr('lp3', 10.6, 10.62) });
    _falam.push('lp1', 'lp6', 'lp3'); _clamor = { ks: ['lp1', 'lp6', 'lp3'], desde: 10.4 };
    _grupo = { nome: 'gritando', ks: ['lp1', 'lp6', 'lp3'], n: 3 };
  } else if (t < 14.60) {
    // ——— 06 · "mestre, tem compaixão da gente!'": o SAMARITANO (túnica verde: o figurino distinto) e lp4, de perto, gritando; em "compaixão" (13,48) baixam a mão
    //      estendida e abrem as DUAS mãos, palmas para cima, à altura do peito (súplica: regra 85) ———
    _cena = '06 compaixao'; _foco = ['sam', 'lp4']; _alt = 0.26;
    amb('cafar');
    const al = [RX + 8.1, 1.0, 0.3]; camMove(t, 12.32, 14.60, pos(al, -20, 9.0, 0.5), pos(al, -19, 8.85, 0.5), al, al, 40);
    const fr = (a) => { const kb = ease(t, 13.05, 13.3), kr = ease(t, 13.3, 13.75); return { e: fala(t, a, 14.3, 'falaChoque', 'choque'), look: -0.5, queixo: 0.06, ...(kr > 0 ? { ...retaIK(SOLTO_O, ROGA_A, kr * (1 - ease(t, 14.15, 14.55))), ...(kr > 0.5 && t < 14.35 ? { concha: true } : {}) } : retaIK(ALCANCA_E, SOLTO_O, kb)) }; };
    gL(['sam', 'lp4'], { sam: fr(12.36), lp4: fr(12.45) });
    _falam.push('sam', 'lp4'); _clamor = { ks: ['sam', 'lp4'], desde: 12.32 };
    _grupo = { nome: 'da gente', ks: ['sam', 'lp4'], n: 2 };
  } else if (t < 16.10) {
    // ——— 07 · "e ele nem chega perto,": [revisão v131 · regras 113/26] Jesus PARADO no lugar com os DOIS discípulos (os três inteiros, ≥ 25%), olhando para a direita,
    //      para a estrada onde os dez ficaram LONGE (todos FORA do quadro, à direita: nenhum fatiado nem escondido pelo motor); ele não dá um passo (AUDIT P2: ≥ 5 m) ———
    _cena = '07 nem perto'; _foco = ['jesus']; _alt = 0.25; _longe = { k: 'jesus', min: 5.0 };
    // [revisão v131 r2 · bloqueante 3] "e ELE nem chega perto" (CITA: Jesus no _foco, ≥ 25%): Jesus GRANDE embaixo, PARADO, de costas para a esquerda de onde veio;
    //   lá no FUNDO, a ~12,5 m, os cinco que gritaram (05/06) em zigue-zague, PEQUENOS (~13%), e entre eles e Jesus um vão de chão VAZIO.
    //   Posições SÓ deste plano (como _lugares): os cinco na estrada, em x ≈ RX + 13; os outros cinco e os discípulos fora do quadro, dos lados.
    //   Os cortes 06 → 07 (−20° → −95°) e 07 → 08 (−95° → −20°) mudam o ângulo de fato.
    amb('cafar');
    const al = [J[0], 0.9, J[1] - 0.3]; camMove(t, 14.60, 16.10, pos(al, -95, 5.5, 2.5), pos(al, -94, 5.4, 2.45), al, al, 44);
    const P07 = { jesus: J, d3: [RX - 0.6, 3.6], d4: [RX - 1.0, -3.4],
      lp3: [RX + 13.0, -1.4], lp1: [RX + 13.4, -0.3], sam: [RX + 13.0, 0.55], lp4: [RX + 13.4, 3.05], lp6: [RX + 13.0, 3.9],   // (três de um lado, dois do outro: o vão fica na linha de Jesus, ninguém atrás dele)
      lp9: [RX + 18.15, -7.5], lp2: [RX + 17.30, 7.5], lp8: [RX + 14.85, -7.0], lp5: [RX + 14.32, 7.0], lp7: [RX + 13.15, -6.5] };
    grp(P07, { jesus: { e: 'serenoN', look: 0.35, cabeca: 3 }, d3: { e: 'perplexo', look: 0.5 }, d4: { e: 'perplexo', look: 0.5 },
      ...Object.fromEntries(LEP.map(k => [k, { ...rostoLep(k, t), e: 'choque', queixo: 0.06, look: 0.25 }])) });   // (de longe, parados, os braços soltos como no fim do 06; olham para Jesus, embaixo à direita)
    _grupo = { nome: 'os cinco de longe', ks: ['lp3', 'lp1', 'sam', 'lp4', 'lp6'], n: 5 };
  } else if (t < 17.60) {
    // ——— 08 · "só olha e manda direto:": Jesus de perto (≥ 40%); em "olha" (16,10–16,40) VIRA a cabeça e os olhos para eles (à direita: regra 131) ———
    _cena = '08 olha'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 16.10, 17.60, -20, -18, 3.3, 3.15, 1.3, 34, -0.08);   // [revisão v131] de 3/4 pela esquerda: o discípulo de trás fica TODO fora do quadro
    const kv = ease(t, 16.15, 16.55);
    g3({ jesus: { e: t < 17.1 ? 'serenoN' : 'alegre', look: lerp(-0.1, 0.55, kv), cabeca: lerp(-1, 5, kv) } });   // [revisão v131 · regras 72/81] depois de olhar, ainda de olhos abertos, o rosto se abre num sorriso (o MESMO olho do 09)
    _olhar = { k: 'jesus', lado: 1, a: 16.12, b: 16.6 };
  } else if (t < 19.53) {
    // ——— 09 · "'vão se mostrar pros sacerdotes'.": Jesus (meio corpo, outro ângulo); em "vão" (17,60) o braço direito se estende para a ESTRADA (para onde eles vão),
    //      palma para cima, à altura do peito (de 124); fala calmo ———
    _cena = '09 vao'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    const al = [J[0] + 0.35, 1.05, J[1]]; camMove(t, 17.60, 19.53, pos(al, 10, 4.5, 0.45), pos(al, 9, 4.35, 0.45), al, al, 38);
    const kb = ease(t, 17.55, 17.95);
    g3({ jesus: { e: fA(17.62, 19.21), look: 0.55, cabeca: 4, ...retaIK(SOLTO_O, MOSTRA_D, kb), ...(kb > 0.5 ? { concha: 'd' } : {}) } });   // [revisão v131] olhos ABERTOS e sorriso simétrico (nada do 'calmo' de pálpebra caída)
    _falam.push('jesus');
  } else if (t < 21.40) {
    // ——— 10 · "eles vão, obedecendo, e no": a PARTIDA (regra 38): câmera FIXA (as 7 amostras do plano), de frente; lp3 e lp6 (o meio do grupo) viram e VÃO para a direita,
    //      ≥ 1/3 da largura, a cabeça baixa de novo (ainda doentes) ———
    _cena = '10 obedecem'; _foco = ['lp9', 'lp2']; _alt = 0.25; _dirKey = 'segue';
    amb('cafar');
    const al = [RX + 18.23, 1.1, -0.53]; camPan(19.53, 21.40, al, 0, 6, 9.5, 0.3, 36);   // [revisão v131 · regra 51] FIXA, de 3/4: os DOIS da FRENTE da fila (ninguém à frente deles sai pela borda) GRANDES (≥ 25%) partindo ≥ 1/3 da largura
    const kq = ease(t, 19.6, 20.0), ida = k => ({ e: 'sad', look: lerp(-0.45, 0.4, kq), queixo: lerp(0.06, 0.25, kq), ...walkL(k, t, PH[k]) });
    gL(LEP, Object.fromEntries(LEP.map(k => [k, ida(k)])), posLep);   // (todos andam; o plano mostra os que cabem inteiros: lp3 e lp6)
    _partida = { lp9: proj(xLep('lp9', t), 1.0, LP0.lp9[1])[0], lp2: proj(xLep('lp2', t), 1.0, LP0.lp2[1])[0] };
    _anda130 = t > TWk('lp9') + 0.05 ? { ks: ['lp9', 'lp2'], dir: 1 } : null;
    _grupo = { nome: 'eles vão', ks: ['lp9', 'lp2'], n: 2 };
  } else if (t < 23.15) {
    // ——— 11 · "caminho acontece o impossível:": o grupinho da FRENTE (lp2, lp9) na estrada, a câmera BAIXA (o céu atrás das cabeças: a luz se lê, regra 91) e mais lenta
    //      que eles; a LUZ desce sobre cada um (o feixe suave de fora do quadro até a poça nos pés, ATRÁS do cartão) e o pano CAI pelas costas; o rosto sobe, alegre ———
    _cena = '11 impossivel'; _foco = ['lp9', 'lp2']; _alt = 0.30; _dirKey = 'segue';
    amb('cafarL');
    camPan(21.40, 23.15, [(xLep('lp2', 21.40) + xLep('lp9', 21.40)) / 2, 1.1, -1.025], 0.85, 2, 7.5, -0.35, 36);   // [revisão v131] de frente: os outros (que partem depois) todos fora   // (0,85 m/s: mais lenta que eles)
    gL(LEP, Object.fromEntries(LEP.map(k => [k, { look: 0.35, ...walkL(k, t, PH[k]) }])), posLep);   // (todos andam; o plano mostra os que cabem inteiros: lp9 e lp2)
    _luzCura = { ks: ['lp2', 'lp9'] }; _anda130 = { ks: ['lp2', 'lp9'], dir: 1 };
  } else if (t < 26.14) {
    // ——— 12 · "enquanto andam, ficam limpos, a lepra some.": o SAMARITANO e lp4 de perto, andando (a câmera BAIXA, mais lenta que eles); a luz passa por lp4 (24,43) e
    //      pelo samaritano (24,64: "limpos"): o pano cai, o TURBANTE laranja aparece, a cabeça sobe e o rosto se abre (nada no corpo muda: só pano e postura) ———
    _cena = '12 limpos'; _foco = ['sam', 'lp4']; _alt = 0.25; _dirKey = 'segue';
    amb('cafarL');
    camPan(23.15, 26.14, [(xLep('lp4', 23.15) + xSam(23.15)) / 2 - 0.5, 1.1, -0.075], 0.88, 42, 8.0, -0.45, 36);   // [revisão v131] de 3/4 pela direita: lp1/lp6 (à frente) todos fora
    gL(LEP, Object.fromEntries(LEP.map(k => [k, { look: 0.35, ...walkL(k, t, PH[k]) }])), posLep);   // (o plano mostra os que cabem inteiros: o samaritano e lp4)
    _luzCura = { ks: ['sam', 'lp4'] }; _anda130 = { ks: ['sam', 'lp4'], dir: 1 };
  } else if (t < 27.14) {
    // ——— 13 · "só que um percebe,": o samaritano PARA (as pernas se juntam: regra 2) e OLHA as próprias mãos abertas diante do peito (palmas para cima), espantado e feliz;
    //      lp4 segue andando para o fundo da estrada (inteiro, de 3/4: ninguém sai fatiado pela borda) ———
    _cena = '13 percebe'; _foco = ['sam']; _alt = 0.40; _dirKey = 'segue';
    amb('cafarC');
    const al = [xSam(26.5) - 0.05, 1.15, LP0.sam[1]]; camMove(t, 26.14, 27.14, pos(al, -38, 3.9, 0.05), pos(al, -37, 3.75, 0.05), al, al, 38);
    const km = ease(t, 26.3, 26.7);
    gL(LEP, { ...Object.fromEntries(LEP.map(k => [k, { look: 0.35, ...walkL(k, t, PH[k]) }])),
      sam: { e: 'alegre', look: lerp(-0.2, 0.35, km), queixo: 0.18 * km, ergue: 0.25 * (1 - km), ...retaIK(SOLTO_O, OLHA_MAOS, km), ...(km > 0.5 ? { concha: 'd' } : {}), ...walkL('sam', t, PH.sam) } }, posLep);
  } else if (t < 29.47) {
    // ——— 14 · "volta na hora louvando a deus em voz alta,": a VOLTA (regras 38/104): câmera FIXA, de perfil; o samaritano anda da DIREITA para a ESQUERDA (≥ 1/3 da largura),
    //      os braços abertos (o LOUVOR aprovado em 128), o rosto erguido, a boca do sorriso aberto (falaAlegre: regra 30) ———
    _cena = '14 volta'; _foco = ['sam']; _alt = 0.25; _dirKey = 'volta';
    amb('cafar');
    const al = [RX + 9.0, 1.0, -0.5]; camMove(t, 27.14, 29.47, pos(al, 55, 11.2, 1.45), pos(al, 55, 11.2, 1.45), al, al, 34);   // [revisão v131 · regra 51] FIXA, de 3/4 pela direita: ele GRANDE (≥ 25%) volta para a esquerda ≥ 1/3 da largura; os outros já fora do quadro
    const ko = ease(t, 27.3, 27.75);
    gL(LEP, { ...Object.fromEntries(LEP.map(k => [k, { look: 0.35, ...walkL(k, t, PH[k]) }])),
      sam: { e: t < 27.9 ? 'alegre' : fA(27.9, 29.34), look: -0.45, ergue: 0.25 + 0.15 * ko, ...retaIK(OLHA_MAOS, LOUVOR_S, ko), concha: true, ...(t >= SAM_VOLTA ? andaK(t, 0, ease(t, SAM_VOLTA, SAM_VOLTA + 0.2)) : {}) } }, posLep);
    _partida = { sam: proj(xSam(t), 1.0, LP0.sam[1])[0] };
    _louvor = { k: 'sam', desde: 27.75 }; _falam.push('sam');
    _anda130 = t > SAM_VOLTA + 0.05 ? { ks: ['sam'], dir: -1 } : null;
  } else if (t < 31.98) {
    // ——— 15 · "se joga no chão aos pés de jesus e solta um": [revisão v131 r2 · regras 57/64/74/95] câmera ALTA (43°), de frente: o samaritano cai de joelhos
    //      DIANTE de Jesus (1 m à frente, para a câmera) e se CURVA para o chão [revisão v131 r3: nada de rostoChao, que virava um disco escuro sem traços] — o tronco e a cabeça descem e inclinam
    //      de modo CONTÍNUO (ease, sem troca por limiar), o rosto de olhos abertos SEMPRE visível, as mãos no chão — na tela a cabeça dele fica JUNTO AOS PÉS de Jesus. Jesus olha para ELE (ternura: as pupilas descem para a direita).
    //      Em "solta" (31,3) o tronco sobe, de olhos abertos, e as mãos se juntam para o "obrigado". Os discípulos ficam fora do quadro ———
    _cena = '15 aos pes'; _foco = ['sam', 'jesus']; _alt = 0.25; _dirKey = 'volta';
    amb('cafar');
    const al = [RX + 0.75, 0.75, 0.9]; camMove(t, 29.47, 31.98, pos(al, 5, 3.9, 3.3), pos(al, 6, 3.85, 3.26), al, al, 38);
    const ka = ease(t, 29.3, 29.65), kb = ease(t, 29.5, 29.85), kp = ease(t, 29.65, 30.1) * (1 - ease(t, 31.25, 31.75));   // (o plano começa com ele JÁ caindo: em pé ele cobriria Jesus)
    g3({ jesus: { e: 'ternura', look: 0.4, cabeca: 6 }, d3: { e: 'serenoN', look: 0.5 }, d4: { e: 'serenoN', look: 0.5 } });
    const braco = { ...retaIK(LOUVOR_S, ORA_B, kb), ...(kb < 0.5 ? { concha: true } : {}), ...(kb > 0.95 ? { ora: true } : {}) };
    P_('sam', ...K15, { e: 'alegre', look: -0.5, ergue: 0.2 * (1 - kp), ajoelhado: ka, solas: 'd', ...braco, ...(kp > 0.001 ? { lean: -7 * kp, aceno: 90 * kp, queixo: 0.2 * kp, maosChao: kp } : {}) });
    _ajoelha = { k: 'sam', a: 29.3, b: 29.65 };
  } else if (t < 35.28) {
    // ——— 16 · "'obrigado', e o mais doido é que ele é samaritano.": [revisão v131 r2 · regras 78/192] UM plano só (nada de zoom pulado 16 → 17): ele, de joelhos,
    //      DE PERTO (≥ 40%, câmera alta), ergue o rosto e agradece de mãos postas; a câmera contorna devagar (6° → −18°, sem corte) e mostra o turbante laranja e a túnica
    //      verde (o estrangeiro), sorrindo, olhando para Jesus (fora do quadro, à esquerda) ———
    _cena = '16 obrigado'; _foco = ['sam']; _alt = 0.40;
    amb('cafar');
    camMove(t, 31.98, 35.28, pos([RX + 2.0, 0.7, 0.8], 6, 3.0, 2.2), pos([RX + 1.8, 0.7, 0.8], -18, 3.0, 2.2), [RX + 2.0, 0.7, 0.8], [RX + 1.8, 0.7, 0.8], 36);
    g3({ jesus: { e: 'alegre', look: 0.55, cabeca: 4 }, d3: { e: 'perplexo', look: 0.5 }, d4: { e: 'perplexo', look: 0.5 } });
    P_('sam', ...K2, { e: t < 32.56 ? fA(31.98, 32.56) : 'alegre', look: -0.5, ergue: 0.2 + 0.35 * ease(t, 31.98, 32.3), ...ajoS(1), ...ORA_B });
    if (t < 32.56) _falam.push('sam');
  } else if (t < 37.16) {
    // ——— 18 · "jesus fica tipo: 'pera…": Jesus de perto, sereno (nunca bravo: J1); para e olha para a ESTRADA (à direita, longe), procurando ———
    _cena = '18 pera'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 35.28, 37.16, -20, -18, 3.25, 3.1, 1.3, 34, -0.08);   // [revisão v131] de 3/4 pela esquerda: o discípulo atrás e o samaritano ficam TODOS fora do quadro
    const kv = ease(t, 36.3, 36.75);
    g3({ jesus: { e: kv < 0.5 ? 'serenoN' : 'perplexo', look: lerp(-0.2, 0.6, kv), cabeca: lerp(-2, 5, kv) }, d3: { e: 'perplexo', look: 0.5 }, d4: { e: 'perplexo', look: 0.5 } });
    _olhar = { k: 'jesus', lado: 1, a: 36.25, b: 36.8 };
  } else if (t < 38.40) {
    // ——— 19 · "não eram dez?": Jesus (meio corpo); [revisão v131] o MESMO rosto perplexo do fim do 18 (sobrancelhas erguidas e simétricas, olhos abertos: falaPerplexo),
    //      e a palma DIREITA sobe para cima, aberta para a estrada, DEPOIS do corte (37,4–37,8: nada de braço no meio do caminho no corte) ———
    _cena = '19 eram dez'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    const al = [J[0] + 0.3, 1.05, J[1]]; camMove(t, 37.16, 38.40, pos(al, 14, 4.5, 0.6), pos(al, 13, 4.35, 0.6), al, al, 38);
    const kb = ease(t, 37.4, 37.8);
    g3({ jesus: { e: fala(t, 37.16, 38.06, 'falaPerplexo', 'perplexo'), look: 0.6, cabeca: 5, ...retaIK(SOLTO_O, FALA_JD, kb), ...(kb > 0.5 ? { concha: 'd' } : {}) }, d3: { e: 'perplexo', look: 0.5 }, d4: { e: 'perplexo', look: 0.5 } });
    _falam.push('jesus');
  } else if (t < 39.56) {
    // ——— 20 · "cadê os outros nove?": a ESTRADA VAZIA: Jesus à esquerda, inteiro, olhando para ela; ninguém no caminho (só os panos cinza caídos, lá longe) ———
    _cena = '20 nove'; _foco = ['jesus', 'sam']; _alt = 0.20; _estrada = { desde: 38.40 };
    amb('cafar');
    const al = [RX + 1.0, 0.7, 0.8]; camMove(t, 38.40, 39.56, pos(al, -24, 4.9, 3.6), pos(al, -23, 4.8, 3.53), al, al, 38);   // do ALTO (≥ 35°: ele está de joelhos, regra 57), da esquerda: a estrada VAZIA atrás, à direita
    g3({ jesus: { e: fala(t, 38.40, 39.30, 'falaPerplexo', 'perplexo'), look: 0.6, cabeca: 5, ...FALA_JD }, d3: { e: 'perplexo', look: 0.5 }, d4: { e: 'perplexo', look: 0.5 } });
    P_('sam', ...K2, { e: 'alegre', look: -0.5, ergue: 0.55, ...ajoS(1), ...ORA_B });
    _falam.push('jesus');
  } else if (t < 42.30) {
    // ——— 21 · "ninguém voltou, só esse estrangeiro?": os dois, do alto em 3/4: a palma de Jesus DESCE da estrada e se volta para ELE (para cima: "esse", regra 58) ———
    _cena = '21 estrangeiro'; _foco = ['sam', 'jesus']; _alt = 0.18;
    amb('cafar');
    const al = [RX + 1.2, 0.7, 0.0]; camMove(t, 39.56, 42.30, pos(al, 12, 7.0, 5.0), pos(al, 13, 6.9, 4.93), al, al, 34);   // do alto (39°), 3/4 pela esquerda
    const ka = ease(t, 40.5, 40.95);
    g3({ jesus: { e: fala(t, 39.56, 41.58, 'falaPerplexo', 'perplexo'), look: lerp(0.6, 0.55, ka), cabeca: lerp(5, 3, ka), ...retaIK(FALA_JD, ERGUE_B, ka), concha: 'd' }, d3: { e: 'perplexo', look: 0.5 }, d4: { e: 'perplexo', look: 0.5 } });
    P_('sam', ...K2, { e: 'alegre', look: -0.5, ergue: 0.55, ...ajoS(1), ...ORA_B });
    _falam.push('jesus');
  } else if (t < 44.69) {
    // ——— 22 · "aí ele olha pra esse que voltou e fala:": [revisão v131 · regras 39/72/131] de FRENTE e do alto (≥ 35°: ele de joelhos), os dois: Jesus em pé à esquerda,
    //      o samaritano de joelhos à direita, ABAIXO dele na tela. Em "olha" (42,66) a cabeça de Jesus GIRA para ele e o rosto passa, de olhos abertos, do perplexo para o
    //      neutro e daí para a TERNURA (as pupilas descem e vão para a direita: para ele); em "fala" a palma direita, para cima, começa a subir (o "levanta") ———
    _cena = '22 olha'; _foco = ['jesus', 'sam']; _alt = 0.25;
    amb('cafar');
    const al = CAM22.al; camMove(t, 42.30, 44.69, pos(al, CAM22.yaw, CAM22.d, CAM22.dy), pos(al, CAM22.yaw + 1, CAM22.d - 0.1, CAM22.dy - 0.06), al, al, CAM22.fov);
    const kv = ease(t, 42.6, 43.05), kp = ease(t, 44.2, 44.62);
    g3({ jesus: { e: t < 42.72 ? 'perplexo' : t < 42.9 ? 'serenoN' : 'ternura', look: lerp(0.2, 0.55, kv), cabeca: lerp(1, 10, kv), ...retaIK(ERGUE_B, ERGUE_A, kp), concha: 'd' }, d3: { e: 'perplexo', look: 0.5 }, d4: { e: 'perplexo', look: 0.5 } });
    P_('sam', ...K2, { e: 'alegre', look: -0.5, ergue: 0.55, ...ajoS(1), ...ORA_B });
    _olharTela = { k: 'jesus', alvo: 'sam', a: 42.55, b: 43.1 };
  } else if (t < 45.84) {
    // ——— 23 · "'levanta e vai;": os dois, de lado e um pouco do alto; em "levanta" (44,69) a palma DIREITA de Jesus, para cima, SOBE (o gesto de erguer) e o samaritano
    //      se LEVANTA (0,5 s: o topo da cabeça sobe ≥ 15% da altura da tela, regra 63) ———
    _cena = '23 levanta'; _foco = ['sam']; _alt = 0.30;
    amb('cafar');
    const al = [K2[0], 0.9, K2[1] + 0.05]; camMove(t, 44.69, 45.84, pos(al, 10, 2.5, 2.0), pos(al, 11, 2.47, 1.98), al, al, 38);   // [revisão v131] ele de perto (o levantar sobe ≥ 15%), Jesus todo fora (à esquerda)   // do alto (37°), 3/4 pela direita, de perto (o levantar tem de subir ≥ 15% da tela)   // (de 3/4 pela direita e do alto: ele na frente, Jesus um passo atrás, à esquerda)
    const kl = ease(t, 44.78, 45.28), kg = ease(t, 44.7, 45.1);
    g3({ jesus: { e: fA(44.69, 45.47), look: 0.55, cabeca: lerp(5, 3, kl), ...retaIK(ERGUE_B, ERGUE_A, kg), concha: 'd' }, d3: { e: 'serenoN', look: 0.5 }, d4: { e: 'serenoN', look: 0.5 } });
    P_('sam', ...K2, { e: 'alegre', look: -0.5, ergue: 0.55 * (1 - kl) + 0.2 * kl, ...ajoS(1 - kl), ...retaIK(ORA_B, SOLTO_O, kl), ...(kl < 0.12 ? { ora: true } : {}) });
    _falam.push('jesus'); _levantaS = { k: 'sam', a: 44.78, b: 45.28 };
  } else if (t < 47.22) {
    // ——— 24 · "tua fé te salvou'.": Jesus de perto, sorrindo; a palma direita para cima, para ELE (em pé, à direita) ———
    _cena = '24 fe'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 45.84, 47.22, -20, -18, 3.15, 3.0, 1.3, 34, -0.08);
    g3({ jesus: { e: fA(45.84, 46.66), look: 0.5, cabeca: 3, ...retaIK(FALA_JD, SOLTO_O, ease(t, 46.7, 47.15)), ...(t < 46.93 ? { concha: 'd' } : {}) } });   // (a palma desce depois da frase: o 25 começa com os braços soltos)
    _falam.push('jesus');
  } else if (t < 49.44) {
    // ——— 25 · "e fica aquele silêncio que pesa:": o aberto: Jesus, o samaritano EM PÉ (alegre, quieto, olhando para Jesus) e os discípulos; ninguém fala ———
    _cena = '25 silencio'; _foco = ['sam', 'jesus']; _alt = 0.15;
    amb('cafar');
    const al = [RX + 1.9, 0.7, 0.0]; camMove(t, 47.22, 49.44, pos(al, 30, 9.5, 5.2), pos(al, 31, 9.35, 5.12), al, al, 40);   // [revisão v131 r2] ABERTO e do ALTO, pela direita (o 27 é de perto, pela esquerda): os dois pequenos e a estrada VAZIA por onde os nove foram
    g3({ jesus: { e: 'alegre', look: 0.5, cabeca: 3, ...SOLTO_O }, d3: { e: 'serenoN', look: 0.5 }, d4: { e: 'serenoN', look: 0.5 } }, k => k === 'jesus' ? J : [GRUPO[k][0] - 1.0, GRUPO[k][1]]);   // (Jesus com o MESMO olho aberto e sorriso do fim do 24; os discípulos 1 m mais à esquerda: TODOS fora do quadro aberto, nada de meio cartão)
    P_('sam', ...K2, { e: 'alegre', look: -0.5, ergue: 0.2 });
  } else if (t < 51.09) {
    // ——— 26 · "cura aconteceu pra todos,": o CAMPO (o monte de 099, de novo): os NOVE curados, sem o pano, andando alegres para longe (da esquerda para a direita,
    //      a mesma direção da partida), em grupinhos soltos; a câmera mais lenta que eles ———
    _cena = '26 todos'; _foco = [...NOVE]; _alt = 0.10; _aberto = true; _dirKey = 'segue';
    amb('campoV');
    const M26 = { lp9: [-3.84, 3.72], lp2: [-2.13, 4.15], lp8: [-3.14, 6.48], lp5: [0.81, 2.03], lp7: [-1.49, 1.56], lp1: [5.0, -2.4], lp6: [6.01, 1.82], lp3: [5.2, -0.9], lp4: [0.73, 4.16] };   // (espalhados: nenhuma cabeça atrás de outra)
    camPan(49.44, 51.09, [MX + 0.46, 0.9, 2.53], 0.6, -54, 12.06, 7.86, 42);   // do ALTO (34°), 3/4 de trás: eles se afastam pelo campo (a câmera a 0,6 m/s, mais lenta)
    grp(Object.fromEntries(NOVE.map(k => [k, [MX + M26[k][0], M26[k][1]]])), Object.fromEntries(NOVE.map(k => [k, { e: 'alegre', look: 0.4, ergue: 0.25, ...andaK(t, PH[k], 1) }])), {},
      (k, tt) => [MX + M26[k][0] + 0.95 * (tt - 49.44), M26[k][1]]);
    _anda130 = { ks: [...NOVE], dir: 1 };
    _grupo = { nome: 'todos (os nove)', ks: [...NOVE], n: 9 };
  } else {
    // ——— 27 · "mas gratidão… só um escolhe voltar." (e o silêncio do fim): os dois de perto, o samaritano EM PÉ olha para Jesus, sereno e feliz; Jesus olha para ele;
    //      a câmera se afasta devagar; nenhuma piscada depois da última palavra ———
    _cena = '27 so um'; _foco = ['sam', 'jesus']; _alt = 0.30;
    amb('cafarW');
    const al = [RX + 1.4, 0.7, 0.0]; camMove(t, 51.09, DUR, pos(al, -30, 7.5, 1.0), pos(al, -29, 7.85, 1.05), al, al, 34);
    const pisca = t < 53.6 ? {} : { blink: false };
    g3({ jesus: { e: 'serenoN', look: 0.5, cabeca: 3, ...pisca }, d3: { e: 'serenoN', look: 0.5, ...pisca }, d4: { e: 'serenoN', look: 0.5, ...pisca } });
    P_('sam', ...K2, { e: 'alegre', look: -0.5, ergue: 0.15, ...pisca });
  }
  // [130 · W11] a LUZ que passa (o feixe de fora do quadro + o contraluz atrás dos ombros + a poça nos pés), POSTA depois do P_ do quadro (regra 198): para cada um no
  //   plano, perto de tc(k) — sobe em 0,35 s, fica 0,4 s e se recolhe em 0,5 s; só nos planos da estrada (11/12)
  if (_luzCura) for (const k of _luzCura.ks) { if (!cards[k].m.visible) continue; const o = luzK(k, t); if (o <= 0.01) continue;
    const P = cards[k].m.position;   // (nada por cima da cabeça: regra 13 — a luz é o CONTRALUZ atrás do corpo e a poça nos pés)
    contraluz(k, o); { const Q = atras(poseCartao(k, 300, 600), 0.35), sc = cards[k].m.scale.x, m = glowT('p', Q.x, Q.y, Q.z, 1.7 * sc, 0.24 * o, 1.8 * sc); if (m) m.userData.luzDe = k; }   // (+ um halo atrás dos ombros: o brilho se lê dos lados do rosto, nunca por cima)
    POOLS.p.forEach(m => { if (m.visible && !m.userData.luzDe && !m.userData.dono) m.userData.luzDe = k; });
    const d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3), m2 = glowT('p', P.x + d.x, 0.08, P.z + d.z, 1.3, 0.30 * o, 0.35); if (m2) m2.userData.luzDe = k; }   // a poça nos pés (encosta na pessoa: regra 61)
  // [130 · revisão v131] os PANOS: só nos planos da ESTRADA (11/12) e só os de quem está no plano (_luzCura.ks); caindo (PANO_DUR depois de tc) ATRÁS das costas
  //   (rente ao cartão: some atrás do corpo), dobrando-se; no chão, um montinho baixo em dobras onde k estava em tc (função só do tempo). Do 13 em diante a câmera
  //   é outra (o samaritano já andou ~1,5 m): os panos ficam para trás, fora do quadro
  _panos = [];
  for (const k of LEP) { const G = PANO[k]; G.visible = false; if (!curado(k, t) || !_fora || !_luzCura || !_luzCura.ks.includes(k)) continue;
    const tc = TC[k], u = clamp((t - tc) / PANO_DUR), x = k === 'sam' ? xSam(tc) : xLep(k, tc), z = LP0[k][1] - 0.16, y = lerp(1.43, 0.02, u * u);
    if (u < 1 && !cards[k].m.visible) continue;   // (o pano que CAI só com o dono à vista: nada cai do nada)
    const kd = clamp((t - tc - 0.05) / 0.2); if (kd >= 1) continue;   // [revisão v131 r3] o pano escorrega da cabeça e se DESFAZ na luz JÁ CAINDO (0,05–0,25 s depois da cura: nada de disco cinza saindo pelo lado do corpo); [revisão v131 · regras 41/26] antes: no chão, o pano se DESFAZ na luz em 0,4 s (a lepra some): nada de montinho que lê pedra nem pano fatiado na borda
    G.traverse(m => { if (!m.material) return; if (m.material === inkMat) { m.visible = kd < 0.35; return; } m.material.transparent = true; m.material.opacity = 1 - kd; m.material.depthWrite = kd < 0.01; });   // (o contorno de tinta é COMPARTILHADO: só se esconde, nunca fica transparente)
    G.visible = true; G.position.set(x, y, z - 0.08 * u); if (u < 1) G.position.copy(atras(G.position, 0.14 * (1 - u)));   // (caindo, ATRÁS do cartão para a câmera do plano)
    G.rotation.set(-Math.PI / 2 * sm(u), 0, 0); G.scale.set(1 - 0.6 * u, 1 - 0.2 * u, 1 - 0.75 * sm(u));   // [revisão v131 r3] ESTREITA ao cair (e sem girar de lado): fica dentro da silhueta do dono, nada de disco cinza saindo pelo lado G.updateMatrixWorld(true);   // [revisão v131] deita e ACHATA: no chão, um pano chato e mole (nada de montinho que lê pedra)
    _panos.push({ k, G, u, y }); if (u < 1 && cards[k].m.visible && Math.abs(proj(cards[k].m.position.x, 1.0, cards[k].m.position.z)[0]) < 1) _inteiros.push([`o pano de ${k}`, [G]]); }   // (o pano que CAI é objeto-chave do plano: inteiro no quadro, regra 65)
