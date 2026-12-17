  // [124] efeitos presos a cartões (a chave, a luz do Pai) são POSTOS DEPOIS do P_ do quadro (W11 / regra 198): nada usa a posição de outro quadro
  const g4 = (p = {}, posFn = null, base = {}) => grp(GRUPO, p, base, posFn);
  // a CHAVE na mão k (lado sd), inclinada ang na tela, girada giro em torno da haste, escala s; registra o dono (AUDIT A1/A2: mão na pega, cor × roupa)
  const chaveNa = (k, sd, ang, giro = 0, s = 1) => { if (!cards[k].m.visible || !_pose[k]) return; const A = pegaChave(k, sd); poeChave(A, ang, giro, s); segura('chave', k, sd, A, CHAVE_COR); _chave = { dono: k, sd, s, A: A.clone() }; };
  const ANG_J = 2.0, ANG_JB = Math.PI - 0.4, ANG_P = ANG_P_T;   // Jesus mostra a chave deitada na palma (ponta para a direita); na entrega e na mão de Pedro a ponta fica para BAIXO (longe dos rostos)   // a ponta da chave para FORA (Jesus: para a direita; Pedro: para a esquerda), longe da cabeça (regra 132)
  if (t < 3.20) {
    // ——— 01 · "jesus tá ali com os discípulos, vida seguindo o rolê normal,": o ABERTO que só SITUA (regra 7: corta antes de "chegam", 3,31): os quatro andam pela rua
    //      (da direita para a esquerda, conversando), em profundidades DIFERENTES (nada de fileira); a câmera vai mais devagar que eles (o grupo cruza ~18% na tela) ———
    _cena = '01 caminho'; _foco = ['jesus', 'pedro', 'd3', 'd4']; _alt = 0.20;
    amb('cafar');
    const camL = tt => { const al = [RX + 1.17 + andou(tt) + lerp(-0.12, 0.12, clamp(tt / 3.2)), 0.95, -0.05]; camAt(pos(al, 0, 10.2, 0.6), al, 42, false); };   // (um pouco do alto: as profundidades diferentes se leem, nada de fileira: regra 35)   // (pan LINEAR, no passo deles: o grupo escorrega só 0,24 m)
    camL(t); _camSpec = { a: 0, b: 3.2, f: camL };
    const w = ph => andaK(t, ph, 1);
    g4({ jesus: { e: 'serenoN', look: -0.4, ...w(0) }, pedro: { e: 'alegre', look: -0.45, ...w(1.3) }, d3: { e: 'alegre', look: 0.45, ...w(2.1) }, d4: { e: 'serenoN', look: -0.4, ...w(0.7) } },
      (k, tt) => [GRUPO[k][0] + andou(tt) + (k === 'd3' ? 0.15 : k === 'd4' ? 0.0 : 0), GRUPO[k][1] + ANDA_Z[k] * (1 - ease(tt, 2.2, 3.2))]);   // (d3 um passo mais junto: inteiro no quadro do começo ao fim)
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3', 'd4'], n: 3 };
  } else if (t < 5.55) {
    // ——— 02 · "e eles chegam na região de cesareia de filipe.": câmera FIXA, mais perto (Jesus e Pedro à frente do grupo, ≥ 25%): eles ENTRAM andando pela direita,
    //      cruzam ~37% da largura (regra 10) e, depois de "chegam" (3,31), vão parando (as pernas se juntam ainda a ≥ 0,55 m/s: regra 053) DIANTE DA PEDRA ———
    _cena = '02 chegam'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('cafar');
    const al = [RX + 1.83, 0.95, 0.0]; camAt(pos(al, 0, 8.1, 0.5), al, 42);
    const anda = 1 - ease(t, 4.4, 4.76), w = ph => andaK(t, ph, anda);
    g4({ jesus: { e: 'serenoN', look: lerp(-0.4, 0.3, ease(t, 4.8, 5.2)), ...w(0) }, pedro: { e: t < 5.0 ? 'alegre' : 'serenoN', look: -0.45, ...w(1.3) }, d3: { e: 'alegre', look: 0.45, ...w(2.1) }, d4: { e: 'serenoN', look: -0.4, ...w(0.7) } },
      (k, tt) => [GRUPO[k][0] + andou(tt) + (k === 'd3' || k === 'd4' ? 4.5 : 0), GRUPO[k][1]]);   // (d3 e d4 vêm atrás, ainda fora do quadro à direita)
    _grupo = { nome: 'eles chegam', ks: ['jesus', 'pedro'], n: 2 };
  } else if (t < 8.42) {
    // ——— 03 · "aí ele puxa do nada: 'quem o povo diz que eu sou?'": Jesus de perto (≥ 40%), sereno; olha para os discípulos (à direita) e, em "quem" (7,05),
    //      abre a palma DIREITA para cima, para eles (regras 58/75) ———
    _cena = '03 quem o povo'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 5.55, 8.42, -10, -8, 3.3, 3.15, 1.3, 34, -0.08);
    g4({ jesus: { e: t < 7.0 ? 'serenoN' : fC(7.05, 8.23), look: 0.45, cabeca: 3, ...arco(SOLTO_O, FALA_JD, ease(t, 6.55, 7.0)), ...(t > 6.8 ? { concha: 'd' } : {}) } });
    if (t > 7.05) _falam.push('jesus');
  } else if (t < 10.25) {
    // ——— 04 · "e eles vão soltando o que tão ouvindo:": PEDRO e o discípulo de ferrugem (d4), à direita de Jesus (fora do quadro): se olham e começam a falar ———
    _cena = '04 soltando'; _foco = ['pedro', 'd4']; _alt = 0.30;
    amb('cafar');
    const al = [(PE[0] + D4[0]) / 2, 1.0, (PE[1] + D4[1]) / 2]; camMove(t, 8.42, 10.25, pos(al, 4, 6.4, 0.6), pos(al, 3, 6.2, 0.6), al, al, 38);
    g4({ jesus: { e: 'serenoN', look: 0.4, cabeca: 3, ...arco(FALA_JD, SOLTO_O, ease(t, 8.5, 9.0)), ...(t < 8.75 ? { concha: 'd' } : {}) },
      pedro: { e: t < 8.75 || t >= 9.7 ? 'serenoN' : 'perplexo', look: lerp(-0.45, 0.45, ease(t, 9.0, 9.4)) }, d3: { e: 'alegre', look: 0.45 }, d4: { e: t < 9.6 ? 'serenoN' : 'alegre', look: -0.45, aceno: 6 * pulso(t, 9.7, 0.5) } });   // (as caras já são as do plano seguinte antes do corte: regra 81)
    _grupo = { nome: 'eles', ks: ['pedro', 'd4'], n: 2 };
  } else if (t < 11.90) {
    // ——— 05 · "'uns falam joão batista,": o discípulo de ferrugem (d4) de perto; fala, com a palma ESQUERDA para cima, para Jesus (à esquerda) ———
    _cena = '05 joao batista'; _foco = ['d4']; _alt = 0.40;
    amb('cafarC');
    closeA(D4, 10.25, 11.90, 12, 10, 3.2, 3.05, 1.2, 34, -0.05);
    const kb = ease(t, 11.5, 11.85);   // terminado "batista" (11,76) a mão desce e a cara assenta antes do corte (regra 81)
    g4({ d4: { e: t < 11.8 ? fA(10.38, 11.76) : 'serenoN', look: -0.5, ...(kb > 0 ? arco(FALA_JE, SOLTO_O, kb) : arco(SOLTO_O, FALA_JE, ease(t, 10.3, 10.7))), ...(t > 10.5 && kb < 0.5 ? { concha: 'e' } : {}) }, d3: { e: 'alegre', look: 0.45 } });
    _falam.push('d4');
  } else if (t < 15.62) {
    // ——— 06 · "outros elias… tem quem diga jeremias ou algum profeta'.": o discípulo de verde (d3) e Jesus; d3 fala com a palma DIREITA para cima, para Jesus
    //      (à direita); Jesus escuta, sereno; em "jeremias" (13,73) d3 inclina a cabeça, lembrando ———
    _cena = '06 elias'; _foco = ['d3', 'jesus']; _alt = 0.30;
    amb('cafar');
    const al = [(D3[0] + J[0]) / 2, 1.0, (D3[1] + J[1]) / 2]; camMove(t, 11.90, 15.62, pos(al, 14, 6.0, 0.55), pos(al, 12, 5.8, 0.55), al, al, 38);
    g4({ d3: { e: fA(11.94, 15.39), look: 0.5, cabeca: 4 * ease(t, 13.5, 13.9), ...arco(SOLTO_O, FALA_JD, ease(t, 11.95, 12.35)), ...(t > 12.15 ? { concha: 'd' } : {}) },
      jesus: { e: 'serenoN', look: -0.5, cabeca: -3 } });
    _falam.push('d3');
  } else if (t < 18.22) {
    // ——— 07 · "só que aí jesus vira o jogo e encara eles:": Jesus de perto, outro lado; em "vira" (16,59) VIRA a cabeça e os olhos de d3 (à esquerda) para os discípulos
    //      à frente dele (regra 131) e fica sério ———
    _cena = '07 vira'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 15.62, 18.22, -3, -1, 3.25, 3.1, 1.3, 34, -0.08);
    const kv = ease(t, 16.5, 17.0);
    g4({ jesus: { e: 'serenoN', look: lerp(-0.5, 0.5, kv), cabeca: lerp(-3, 5, kv) } });
    _olhar = { k: 'jesus', lado: 1, a: 16.45, b: 17.05 };
  } else if (t < 20.45) {
    // ——— 08 · "'e vocês, quem dizem que eu sou?'": Jesus, Pedro e d4; em "vocês" (18,43) Jesus abre a palma DIREITA para eles (palma para cima); eles escutam ———
    _cena = '08 e voces'; _foco = ['jesus', 'pedro', 'd4']; _alt = 0.25;
    amb('cafar');
    const al = [(J[0] + D4[0]) / 2, 1.0, (J[1] + D4[1]) / 2 + 0.1]; camMove(t, 18.22, 20.45, pos(al, -6, 9.0, 0.4), pos(al, -5, 8.8, 0.4), al, al, 38);
    g4({ jesus: { e: fC(18.39, 20.25), look: 0.45, cabeca: 2, ...arco(SOLTO_O, FALA_JD, ease(t, 18.25, 18.6)), ...(t > 18.45 ? { concha: 'd' } : {}) },
      pedro: { e: 'serenoN', look: -0.5 }, d4: { e: t < 18.7 ? 'serenoN' : 'perplexo', look: -0.5 } });
    _falam.push('jesus');
    _grupo = { nome: 'vocês', ks: ['pedro', 'd4'], n: 2 };
  } else if (t < 22.28) {
    // ——— 09 · "pedro não pensa muito e manda:": PEDRO de perto (outro ângulo); ergue o rosto, decidido e alegre (nunca bravo: regra 39) ———
    _cena = '09 pedro'; _foco = ['pedro']; _alt = 0.30;
    amb('cafar');
    const al = [PE[0], 1.05, PE[1]]; camMove(t, 20.45, 22.28, pos(al, -4, 4.6, 0.42), pos(al, -3, 4.4, 0.42), al, al, 36);
    g4({ pedro: { e: t < 20.9 ? 'serenoN' : 'alegre', look: -0.5, ergue: 0.25 * ease(t, 21.0, 21.45) } });
  } else if (t < 25.00) {
    // ——— 10 · "'tu és o cristo, o filho do deus vivo.'": PEDRO bem de perto (≥ 40%: o momento-título); em "tu" (22,42) a palma ESQUERDA para cima, estendida para Jesus
    //      (à esquerda, fora do quadro); fala com os olhos alegres e firmes (regra 39: nunca sobrancelha de raiva) ———
    _cena = '10 o cristo'; _foco = ['pedro']; _alt = 0.40;
    amb('cafarC');
    closeA(PE, 22.28, 25.00, -6, -4, 3.1, 2.95, 1.3, 34, -0.06);
    const kb = ease(t, 24.6, 24.9);   // terminado o "vivo" (24,77), a mão desce e a cara assenta ANTES do corte (regra 81)
    g4({ pedro: { e: t < 24.85 ? fA(22.42, 24.77) : 'serenoN', look: -0.5, ergue: 0.25, ...(kb > 0 ? reta(FALA_JE, SOLTO_O, kb) : arco(SOLTO_O, FALA_JE, ease(t, 22.3, 22.6))),   /* (a descida em reta, 0,3 s: em arco a mão abria até a borda do close) */ ...(t > 22.45 && kb < 0.5 ? { concha: 'e' } : {}) } });
    _falam.push('pedro');
  } else if (t < 27.45) {
    // ——— 11 · "e jesus fica tipo bem sério e crava:": Jesus de perto; sereno e SÉRIO (boca fechada, sem sorriso, nunca bravo); olha para Pedro (à direita) ———
    _cena = '11 serio'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 25.00, 27.45, -12, -10, 3.1, 2.95, 1.3, 34, -0.08);
    g4({ jesus: { e: 'serenoN', look: 0.45, cabeca: 2, queixo: 0.15 * ease(t, 26.3, 26.8) } });
    _serioJ = { k: 'jesus', a: 25.2, b: 27.3 };
  } else if (t < 29.55) {
    // ——— 12 · "'bem-aventurado você, simão…": Jesus e Pedro; Jesus fala com a palma DIREITA para cima, para Pedro; Pedro escuta, com ternura ———
    _cena = '12 simao'; _foco = ['jesus', 'pedro']; _alt = 0.30;
    amb('cafar');
    const al = [(J[0] + PE[0]) / 2, 1.05, (J[1] + PE[1]) / 2]; camMove(t, 27.45, 29.55, pos(al, 14, 5.6, 0.55), pos(al, 12, 5.4, 0.55), al, al, 38);
    g4({ jesus: { e: fC(27.62, 29.36), look: 0.45, cabeca: 2, ...arco(SOLTO_O, FALA_JD, ease(t, 27.5, 27.9)), ...(t > 27.7 ? { concha: 'd' } : {}) }, pedro: { e: t < 27.8 ? 'serenoN' : 'alegre', look: -0.5 } });
    _falam.push('jesus');
  } else if (t < 32.95) {
    // ——— 13 · "isso não veio de gente, veio do meu pai;": PEDRO inteiro, câmera um pouco ALTA, a PEDRA grande atrás dele (o fundo escuro que faz a luz se ver: regra 42);
    //      em "veio" (31,18) a LUZ do Pai DESCE atrás dele (a coluna larga de 081, de fora do quadro até a poça nos pés: regras 28/103/128) e, em "pai" (31,76),
    //      ele ergue o rosto, reverente; a luz se recolhe antes do corte (regra 61: não salta para o plano seguinte). Jesus fora do quadro (só a voz) ———
    _cena = '13 meu pai'; _foco = ['pedro']; _alt = 0.30;
    amb('cafar');
    const al = [PE[0], 0.95, PE[1]]; camMove(t, 29.55, 32.95, pos(al, -16, 5.0, 0.55), pos(al, -15, 4.8, 0.5), al, al, 38);
    g4({ pedro: { e: t < 29.9 || t >= 31.45 ? 'alegre' : 'serenoN', look: -0.3 + 0.3 * ease(t, 31.5, 31.9), ergue: 0.45 * ease(t, 31.55, 32.0) } });   // maravilhado: ergue a CABEÇA, as pupilas no centro (regra 71)
    _luzPai = { k: 'pedro', o: ease(t, 30.9, 31.6) * (1 - ease(t, 32.0, 32.6)), desde: 31.6, ate: 31.98 };   // recolhe em 0,6 s e 0,35 s antes do corte (regra 61; brilho ≤ 30 / 0,5 s)
  } else if (t < 34.25) {
    // ——— 14 · "e eu te digo: você é pedro,": Jesus e Pedro, do outro lado; em "você" (33,33) a palma DIREITA de Jesus para cima, para Pedro ———
    _cena = '14 voce e pedro'; _foco = ['jesus', 'pedro']; _alt = 0.30;
    amb('cafar');
    const al = [(J[0] + PE[0]) / 2, 1.05, (J[1] + PE[1]) / 2]; camMove(t, 32.95, 34.25, pos(al, -6, 6.2, 0.55), pos(al, -5, 6.1, 0.55), al, al, 38);
    g4({ jesus: { e: fC(32.36, 33.81), look: 0.45, cabeca: 2, ...arco(SOLTO_O, FALA_JD, ease(t, 32.9, 33.3)), ...(t > 33.1 ? { concha: 'd' } : {}) }, pedro: { e: t < 33.3 ? 'alegre' : 'serenoN', look: -0.5, ergue: 0.25 * (1 - ease(t, 33.0, 33.5)) } });
    _falam.push('jesus');
  } else if (t < 36.85) {
    // ——— 15 · "e sobre essa pedra eu vou construir minha igreja,": aberto, 3/4 pela esquerda: Jesus, Pedro e a PEDRA grande e firme (≥ 15% do quadro, inteira: regras 8/182);
    //      em "pedra" (34,55) o braço direito de Jesus se estende para ela, palma para cima ———
    _cena = '15 pedra'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('cafar');
    // (Jesus e Pedro um passo ABERTOS, um de cada lado: a rocha aparece INTEIRA no meio deles, desobstruída: regras 8/182; d3/d4 fora do quadro)
    const J15 = [RX + 0.2, -0.15], P15 = [RX + 2.1, 0.05];
    camMove(t, 34.25, 36.85, [RX + 1.15, 1.4, 7.5], [RX + 1.17, 1.4, 7.4], [RX + 1.15, 1.0, -2.0], [RX + 1.15, 1.02, -2.0], 44);   // (a câmera um pouco acima das cabeças: as ameias bem acima do topo delas, regra 139; a rocha inteira)
    const k1 = ease(t, 34.3, 34.65), k2 = ease(t, 36.25, 36.75);   // a palma do 14 (FALA_JD) segue direto para a pedra (regra 81: nada de mão que cai no corte)
    g4({ jesus: { e: fC(34.42, 36.75), look: 0.5, cabeca: 3, ...(k2 > 0 ? arco(MOSTRA_D, SOLTO_O, k2) : reta(FALA_JD, MOSTRA_D, k1)), ...(k2 < 0.5 ? { concha: 'd' } : {}) }, pedro: { e: 'serenoN', look: -0.4 } },
      k => k === 'jesus' ? J15 : k === 'pedro' ? P15 : GRUPO[k]);
    _falam.push('jesus');
    _obj = ['pedra', [PEDRA_M]]; _objMin = 0.15; _pedraChave = true;
  } else if (t < 39.72) {
    // ——— 16 · "e nem as portas do hades vão vencer.": Jesus de perto, o rosto FIRME e sereno (nenhuma imagem do Hades: só o rosto), a câmera se aproxima devagar ———
    _cena = '16 firme'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 36.85, 39.72, 2, 0, 3.25, 3.1, 1.3, 34, -0.08);
    g4({ jesus: { e: fC(36.94, 38.94), look: 0.3, cabeca: 1 } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 36.9, b: 39.7 };
  } else if (t < 43.50) {
    // ——— 17 · "e ele ainda entrega a responsabilidade: 'te dou as chaves do reino;": Jesus e Pedro de perto; Jesus abre a palma DIREITA e, em "entrega" (40,25),
    //      uma luz suave nasce na palma e a CHAVE dourada surge dentro dela POR ESCALA (regra 14); a mão de Jesus leva a chave até a concha de Pedro (formada antes:
    //      regra 97) e, em "chaves" (42,46–42,86), a chave passa para a mão dele (um dono por quadro: regra 46) ———
    _cena = '17 chaves'; _foco = ['jesus', 'pedro']; _alt = 0.40;
    amb('cafarC');
    const JJ = [RX + 0.85, 0.35], PP = [RX + 1.75, 0.05];   // os dois mais perto um do outro (Jesus 4 cm+ à frente: o toque das mãos)
    const al = [(JJ[0] + PP[0]) / 2 - 0.08, 1.12, (JJ[1] + PP[1]) / 2]; camMove(t, 39.72, 43.50, pos(al, 4, 5.35, 0.5), pos(al, 3, 5.2, 0.5), al, al, 38);   // (câmera mais ALTA: as ameias longe, bem acima das cabeças: regra 139)
    const kr = ease(t, 41.4, 41.75);   // a concha de Pedro se forma (pronta em 41,75, 0,7 s antes da palavra)
    P_('pedro', ...PP, { e: t < 40.5 ? 'serenoN' : 'serenoN', look: -0.5, ...(t > 42.95 ? arco(RECEBE_PE, PEITO_PE, ease(t, 42.95, 43.4)) : arco(SOLTO_O, RECEBE_PE, kr)), ...(kr > 0.5 && t < 43.15 ? { concha: 'e' } : {}), ...(t >= T_CHAVE ? { segura: true } : {}) });
    const Hp = frente(maoW('pedro', -1), 0.02), kj = ease(t, 39.85, 40.25), kl = ease(t, 41.75, 42.55), kv = ease(t, 42.72, 43.12);
    let armsJ = arco(SOLTO_O, FALA_JD, kj);
    if (kl > 0) { const B2 = { ...SOLTO_O, ...maoNoB('jesus', 1, Hp.clone().add(V3(0, 0.06, 0))) }; armsJ = reta(FALA_JD, B2, kl * (1 - kv)); if (kv > 0) armsJ = reta(B2, SOLTO_O, kv); }
    P_('jesus', ...JJ, { e: fC(42.09, 43.32), look: 0.5, cabeca: 2, ...armsJ, ...(kj > 0.6 && kv < 0.4 ? { concha: 'd' } : {}), ...(t < T_CHAVE && t > 40.4 ? { segura: true } : {}) });
    _falam.push('jesus');
    const ks = ease(t, 40.5, 41.2);   // a chave cresce DENTRO da luz da palma
    if (t < T_CHAVE) { if (ks > 0.001) chaveNa('jesus', 1, lerp(ANG_J, ANG_JB, kl), 0, ks); }
    else chaveNa('pedro', -1, ANG_P + (ANG_JB - (2 * Math.PI + ANG_P)) * (1 - ease(t, T_CHAVE + 0.1, T_CHAVE + 0.6)), 0, 1);
    _luzPalma = { k: 'jesus', o: ease(t, 40.3, 40.6) * (1 - ease(t, 41.2, 41.6)) };
    if (t >= 41.55 && t < 43.15) _toques = [['jesus', 'pedro']];   // as mãos se encostam na entrega (a concha de Pedro pronta em 41,75 até a mão de Jesus se recolher; Jesus à frente)
    if (t >= 41.6 && t < 43.0) _dar = { nome: 'chave', obj: CHAVE, destino: frente(maoW('pedro', -1), 0.05), palavra: T_CHAVE, desde: 41.6, dono: t < T_CHAVE ? 'jesus' : 'pedro', recebe: 'pedro', alt: () => altObj([CHAVE]) };
    if (t > 42.3) { _obj = ['chave', [CHAVE]]; _objMin = 0.10; }   // o objeto-chave conta já crescido, na palavra "chaves" (antes ele nasce na luz da palma)
  } else if (t < 46.33) {
    // ——— 18 · "o que você ligar na terra vai ser ligado nos céus,": PEDRO de perto com a chave diante do peito (mão esquerda); em "ligar" (44,06) ele GIRA a chave
    //      (o gesto de trancar: os dentes passam de um lado para o outro em 0,4 s); em "céus" (45,76) ergue o rosto para o alto ———
    _cena = '18 ligar'; _foco = ['pedro']; _alt = 0.40;
    amb('cafarC');
    closeA([PE[0] - 0.12, PE[1]], 43.50, 46.33, 10, 8, 4.0, 3.85, 1.1, 34, -0.06);
    const kg = ease(t, 44.0, 44.5);   // (0,5 s: o maior passo por quadro fica abaixo de 0,35 rad: G1)
    g4({ pedro: { e: 'serenoN', look: -0.2 + 0.2 * ease(t, 45.5, 45.9), ergue: 0.5 * ease(t, 45.55, 46.0), ...PEITO_PE, segura: true } });
    chaveNa('pedro', -1, ANG_P, Math.PI * kg);
    _giro = { k: 'pedro', a: 44.0, b: 44.5, de: 0, para: Math.PI };
    _obj = ['chave', [CHAVE]]; _objMin = 0.10;
  } else if (t < 49.50) {
    // ——— 19 · "e o que desligar na terra vai ser desligado nos céus.": Jesus e Pedro; em "desligar" (46,63) Pedro gira a chave DE VOLTA; Jesus fala, a palma para Pedro;
    //      em "céus" (48,95) os dois erguem o rosto ———
    _cena = '19 desligar'; _foco = ['jesus', 'pedro']; _alt = 0.30;
    amb('cafar');
    const al = [(J[0] + PE[0]) / 2, 1.05, (J[1] + PE[1]) / 2]; camMove(t, 46.33, 49.50, pos(al, -6, 6.1, 0.55), pos(al, -5, 5.95, 0.55), al, al, 38);
    const kg = ease(t, 46.6, 47.1), ku = ease(t, 48.7, 49.15);
    g4({ jesus: { e: fC(46.39, 49.29), look: lerp(0.45, 0.2, ku), cabeca: 2, ergue: 0.35 * ku },   // (sem a palma: a mão dele cairia em cima da mão de Pedro com a chave)
      pedro: { e: 'serenoN', look: -0.4 * (1 - ku), ergue: 0.5 * (1 - ease(t, 46.4, 46.8)) + 0.5 * ku, ...PEITO_PE, segura: true } });
    chaveNa('pedro', -1, ANG_P, Math.PI * (1 - kg));
    _giro = { k: 'pedro', a: 46.6, b: 47.1, de: Math.PI, para: 0 };
    _falam.push('jesus');
  } else if (t < 52.40) {
    // ——— 20 · "aí, logo depois, jesus corta o clima e avisa": Jesus de perto, sério; em "corta" (51,18) a PALMA à frente do peito ("não": regra 3, abaixo da barba)
    //      e um leve balançar de cabeça ———
    _cena = '20 corta'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 49.50, 52.40, -8, -6, 3.15, 3.0, 1.3, 34, -0.08);
    const kn = ease(t, 50.85, 51.25) * (1 - ease(t, 51.95, 52.3));   // a palma do "não" sobe em "corta" e DESCE antes do corte (no aberto do 21 a palma cairia na barba ou no quadril)
    g4({ jesus: { e: t < 49.75 ? 'serenoN' : 'serenoN', look: 0.35 * (1 - ease(t, 49.5, 49.85)) + 0.3 * ease(t, 49.5, 49.85), ...naoL(kn), nega: 6 * pulso(t, 51.5, 0.7) * Math.sin(t * 12) },
      pedro: { e: 'serenoN', look: -0.4, ...arco(PEITO_PE, SOLTO_O, ease(t, 49.6, 50.2)), segura: true } });   // (Pedro fora do quadro, à direita: a chave continua na mão dele, que desce reta ao lado da coxa: K2/regra 81)
    chaveNa('pedro', -1, ANG_P, 0); _naoOk = 'jesus';
    _naoConta = { k: 'jesus', desde: 51.3, ate: 51.95 }; _serioJ = { k: 'jesus', a: 49.6, b: 52.3 };
  } else if (t < 55.12) {
    // ——— 21 · "firme pra ninguém sair falando que ele é o cristo —": o grupo; Jesus segura a palma do "não" à frente do peito e fala; os discípulos assentem devagar;
    //      Pedro com a chave na mão, o braço reto caído ao lado da coxa ———
    _cena = '21 ninguem'; _foco = ['jesus', 'pedro', 'd4']; _alt = 0.25;
    amb('cafar');
    const al = [(J[0] + D4[0]) / 2, 1.0, (J[1] + D4[1]) / 2]; camMove(t, 52.40, 55.12, pos(al, -6, 9.5, 0.4), pos(al, -5, 9.3, 0.4), al, al, 38);
    g4({ jesus: { e: fC(52.42, 54.84), look: 0.3, nega: 4 * pulso(t, 53.0, 0.8) * Math.sin(t * 10) },   // (o "não" já foi dito com a palma no 20: aqui ele fala, firme, as mãos caídas)
      pedro: { e: 'serenoN', look: -0.45, aceno: 8 * pulso(t, 53.9, 0.6), ...SOLTO_O, segura: true }, d3: { e: 'serenoN', look: 0.45, aceno: 8 * pulso(t, 53.5, 0.6) }, d4: { e: 'serenoN', look: -0.45, aceno: 8 * pulso(t, 54.2, 0.6) } });
    chaveNa('pedro', -1, ANG_P, 0);
    _falam.push('jesus');
    _grupo = { nome: 'ninguém (o grupo)', ks: ['jesus', 'pedro', 'd4'], n: 3 };
  } else {
    // ——— 22 · "fica tudo guardado, pesado e íntimo.": PEDRO de perto, quieto; em "guardado" (55,82) o antebraço sobe girando no cotovelo (colado ao corpo) e a chave
    //      fica junto do PEITO, abaixo da barba; ele olha para Jesus (fora do quadro, à esquerda), sério e sereno; a luz mais baixa e quente; a câmera se afasta devagar ———
    _cena = '22 guardado'; _foco = ['pedro']; _alt = 0.40;
    amb('cafarW');
    closeA([PE[0] - 0.12, PE[1]], 55.12, DUR, -6, -4, 3.6, 3.7, 1.1, 34, -0.06);   // [revisão v125 3] PEDRO de perto (a mão no peito, abaixo da barba, só lê a ≥ 3% dela num close: regra 199); a câmera se afasta devagar
    const kg = ease(t, 55.5, 56.0), pisca = t < 57.2 ? {} : { blink: false };
    g4({ jesus: { e: 'serenoN', look: 0.45, cabeca: 2, ...pisca }, pedro: { e: 'serenoN', look: -0.45, ...arco(SOLTO_O, GUARDA_PE, kg), segura: true, ...pisca } });
    chaveNa('pedro', -1, ANG_P, 0);
    _maoPeito = { k: 'pedro', desde: 56.05 };   // (declarado no plano REAL: a mão tem de estar junto do peito, abaixo da barba, cotovelo baixo)
  }
  // [124 · W11] a LUZ DO PAI (coluna larga + poça + contraluz atrás dos ombros) e a luz da palma, POSTAS depois do P_ do quadro (regra 198)
  if (_luzPai && cards[_luzPai.k].m.visible && _luzPai.o > 0.01) { const oL = _luzPai.o * (TESTE === 'luzFraca' ? 0.49 : 1);   // (o caso luzFraca: a mesma luz a 49%, no LIMITE da L1)
    colunaSobre(_luzPai.k, oL); contraluz(_luzPai.k, oL);
    const P = cards[_luzPai.k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3);   // a POÇA reforçada à frente dos pés (o mesmo pool 'p', baixo e achatado: a poça se lê no chão claro)
    glowT('p', P.x + d.x, 0.08, P.z + d.z, 1.5, 0.30 * oL, 0.35); }
  if (_luzPalma && _luzPalma.o > 0.01 && cards[_luzPalma.k].m.visible && _pose[_luzPalma.k]) { const P = atras(maoW(_luzPalma.k, 1), 0.25); glowT('p', P.x, P.y + 0.12, P.z, 0.42, 0.55 * _luzPalma.o, 0.95); glowT('p', P.x, P.y + 0.05, P.z, 0.25, 0.5 * _luzPalma.o, 0.5); }
