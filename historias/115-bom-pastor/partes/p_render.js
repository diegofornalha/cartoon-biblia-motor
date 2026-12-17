  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  const parab = () => { _parabola = true; MOLDURA.visible = true; };
  if (t < 2.38) {
    // ——— 01 · "jesus tá ali de boa, e do nada": Jesus na rua, tranquilo, sorrindo de leve; a câmera chega devagar ———
    _cena = '01 de boa'; _foco = ['jesus']; _alt = 0.40;
    amb('ruaC');
    closeA(JR, 0, 2.38, -8, -5, 3.6, 3.3, 1.25, 34, -0.05);
    P_('jesus', ...JR, { e: 'alegre', look: 0.1 });   // [revisão 1 · 11] olhos ABERTOS, sereno
  } else if (t < 6.40) {
    // ——— 02 · "começa a juntar publicano e gente toda julgada só pra ouvir ele,": câmera FIXA; os publicanos e a mulher chegam pela ESQUERDA, param diante de Jesus
    //      e olham para ele; Jesus os recebe com a palma ESQUERDA para cima (regras 58/75) ———
    _cena = '02 juntar'; _foco = ['jesus', 'pub1', 'pub2', 'mul1']; _alt = 0.25;
    amb('rua');
    const al = [RX - 0.6, 0.95, 0.3]; camAt(pos(al, 0, 9.0, 0.35), al, 38);
    P_('jesus', ...JR, { e: 'alegre', look: -0.5, ...reta(SOLTO_O, { ...SOLTO_O, ...ikBaixo(-1, 185, 592), concha: 'e' }, ease(t, 3.6, 4.1)), ...(t > 3.85 ? { concha: 'e' } : {}) });
    for (const [k, i] of [['pub1', 0], ['pub2', 1], ['mul1', 2]]) { const t0 = 2.42 + 0.08 * i, q = clamp((t - t0) / 0.9), z = PUB[k][1] - 0.55 * (1 - q), anda = q > 0 && q < 1;
      P_(k, PUB[k][0], z, { e: i === 2 ? 'sad' : 'serenoN', look: 0.5, ...(anda ? passo(t, 6.5, i) : {}) }); }
    _grupo = { nome: 'publicano e gente julgada', ks: ['pub1', 'pub2', 'mul1'], n: 3 };
  } else if (t < 9.24) {
    // ——— 03 · "enquanto os fariseus e escribas ficam cochichando:": os dois de turbante, de perto, um inclinado para o outro (as cabeças SEPARADAS: regra 195), falando
    //      baixo, desconfiados, olhando de lado para Jesus (à esquerda, fora do quadro) ———
    _cena = '03 cochichando'; _foco = ['far1', 'far2']; _alt = 0.30;
    amb('rua');
    // [revisão 1 · 9] de PERTO, em 3/4, as cabeças a 3–5% uma da outra (C5); o de azul COCHICHA para o de ameixa, que escuta olhando para ele; a câmera ALTA
    //   põe as ameias da muralha bem acima dos turbantes (regra 139)
    const F1 = COCH.far1, F2 = COCH.far2, al = [(F1[0] + F2[0]) / 2, 1.05, (F1[1] + F2[1]) / 2]; camMove(t, 6.40, 9.24, pos(al, C03[0], C03[1], C03[2]), pos(al, C03[0] - 3, C03[1] - 0.2, C03[2]), al, al, 38);
    const kl = 1;   // já inclinados um para o outro desde o 1º quadro
    P_('far1', ...F1, { e: fala(t, 6.7, 9.2, 'falaConfuso', 'confuso'), look: 0.55 * kl, lean: 4 * kl, cabeca: 3 * kl });
    P_('far2', ...F2, { e: 'confuso', look: -0.5 * kl, lean: -3 * kl, cabeca: -3 * kl });
    _falam.push('far1'); _cochicha = { ks: ['far1', 'far2'], desde: 6.4 };
    _grupo = { nome: 'os fariseus e escribas', ks: ['far1', 'far2'], n: 2 };
  } else if (t < 11.00) {
    // ——— 04 · "'esse aí recebe pecador': o fariseu de azul na frente, à direita, mostra Jesus com a palma para CIMA (regra 58); lá atrás, Jesus com os publicanos ———
    _cena = '04 recebe'; _foco = ['far1', 'jesus', 'pub1']; _alt = 0.25;
    amb('rua');
    const al = [RX + 1.15, 1.0, 0.8]; camAt(pos(al, 16, 8.8, 0.3), al, 36);
    P_('jesus', ...JR, { e: 'alegre', look: -0.5, ...PAO_JR });   // [revisão 1 · 7] Jesus já com o pão na mão direita (o 05 continua: ele come)
    P_('pub1', ...PUB.pub1, { e: 'alegre', look: 0.5, ...PAO_ER });   // o publicano já com o pão na mão (a refeição com Jesus: o 05 continua daqui)
    const kp = ease(t, 9.45, 9.9);
    P_('far1', RX + 2.25, 1.4, { e: fala(t, 9.36, 10.96, 'falaConfuso', 'confuso'), look: -0.55, ...reta(SOLTO_O, FALA_JE9, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) });
    _falam.push('far1');
  } else if (t < 12.96) {
    // ——— 05 · "(ainda) come com eles": em outro trecho da rua, Jesus de pé à MESA com dois publicanos (nenhum sentado: regra 196); em "come" (11,60) leva o PÃO à
    //      boca (a mordida de 107: o caminho por baixo do queixo, a cabeça desce, depois o pão MORDIDO), todos sorrindo ———
    _cena = '05 come'; _foco = ['jesus', 'pub1', 'pub2']; _alt = 0.25;
    amb('rua');
    MESA_RG.visible = true;
    const al = [MESA_R.x, 1.0, MESA_R.z - 0.6]; camMove(t, 11.00, 12.96, pos(al, -10, 6.7, 1.5), pos(al, -8, 6.6, 1.4), al, al, 40);
    // [revisão 1 · 7] COME na palavra: sobe até debaixo do queixo (11,25–11,52), entra na boca em 2 quadros, MORDE em 11,60, sai em 2 quadros e desce (12,02–12,30)
    // [revisão 1 · 7] o pão chega à boca 0,17 s antes de "come" (11,60) e fica até 11,94; a espera fica mais baixa (v 570) que a de 109, porque o cabelo comprido
    //   e a barba de Jesus descem até v 470: dali até a boca são 2 quadros (W13b)
    //   o cotovelo de dentro (PAO_JR) passa para o de fora (o da boca) DEVAGAR, pelo caminho de ângulos (nenhuma troca de lado num quadro só)
    const kb = ease(t, 11.04, 11.43), kb2 = lin(t, 11.435, 2 / 30), kd2 = lin(t, 11.94, 2 / 30), kd = ease(t, 12.01, 12.40), ida = t < 11.94, k2 = ida ? kb2 : 1 - kd2;
    const ESPERA_J = { ...SOLTO_O, ...ikRamo(1, 320, 575, 1) }, kc = ida ? kb : 1 - kd;
    const armsJ = k2 > 0 ? reta(ESPERA_J, BOCA_PAO, k2) : angCaminho(PAO_JR, ESPERA_J, kc), mord = t >= 11.60;
    P_('jesus', ...MESA_P.jesus, { e: 'alegre', look: 0, queixo: 0.3 * k2, ...armsJ, paoMao: 'd', paoMordido: mord, ...(kb > 0.3 && kd < 0.7 ? { bracoFrente: 'd' } : {}) });
    _pose.jesus.paoMordido = mord; _come = { k: 'jesus', palavra: 11.60 };
    P_('pub1', ...MESA_P.pub1, { e: 'alegre', look: 0.4, ...PAO_ER });
    P_('pub2', ...MESA_P.pub2, { e: 'alegre', look: -0.4, ...PAO_DR });
    _inteiros = [['mesa', [MESA_RG]]];
  } else if (t < 16.36) {
    // ——— 06 · "aí ele olha pra situação e manda uma parábola, tipo:": Jesus de perto; em "olha" (13,44) VIRA a cabeça e os olhos para os fariseus (à direita: regra 131);
    //      em "parábola" (15,08) abre a palma direita para eles, calmo ———
    _cena = '06 olha'; _foco = ['jesus']; _alt = 0.40;
    amb('ruaC');
    closeA(JR, 12.96, 16.36, 10, 7, 3.3, 3.1, 1.3, 34, -0.08);
    const ko = ease(t, 13.3, 13.7);
    // [revisão 1 · 7] continua o 05: o pão MORDIDO na direita, que desce (13,0–13,4); a parábola sai com a palma ESQUERDA aberta (a direita está com o pão)
    const kdp = ease(t, 13.0, 13.4), kpp = ease(t, 14.75, 15.15), armsP = kpp > 0 ? reta(SOLTO_O, PARAB_E, kpp) : reta(PAO_JR, SOLTO_O, kdp);
    P_('jesus', ...JR, { e: t < 14.6 ? 'alegre' : fA(14.64, 16.3), look: lerp(-0.2, 0.55, ko), cabeca: 4 * ko, ...armsP, paoMao: 'd', paoMordido: true, ...(t > 14.95 ? { concha: 'e' } : {}) });
    _olhar = { k: 'jesus', lado: 1, a: 13.25, b: 13.75 };
    if (t > 14.6) _falam.push('jesus');
  } else if (t < 18.48) {
    // ——— 07 · [PARÁBOLA: moldura dourada] "'pera, se você tem cem ovelhas": o pasto, o REBANHO grande (em bolo irregular) e o pastor no meio, com o cajado ———
    _cena = '07 cem'; _foco = ['pastor']; _alt = 0.25; parab();
    amb('parab');
    const al = [REB0.x + 0.4, 0.6, REB0.z + 0.6]; camMove(t, 16.36, 18.48, pos(al, 0, 8.6, 3.4), pos(al, 0, 8.3, 3.3), al, al, 40);
    rebanho(t, 0);
    P_('pastor', ...PR0, { e: 'alegre', look: -0.2, ...CAJ, cajado: true }); _pose.pastor.cajado = true;
  } else if (t < 19.48) {
    // ——— 08 · "e perde uma,": de perto, a OVELHA PERDIDA se afasta do rebanho pastando, para a ESQUERDA, até trás do arbusto (sem lobo, sem ferimento) ———
    _cena = '08 perde'; _foco = []; _alt = 0; _insert = true; parab();
    amb('parab');
    const q = clamp((t - 18.5) / 0.95), x = lerp(REB0.x - 3.65, REB0.x - 3.95, q);
    bicho(OVELHA_P, x, REB0.z + 2.6, Math.PI, t, { s: OV_S, walk: t * 9, cab: 0.3 });
    const al = [REB0.x - 3.85, 0.45, REB0.z + 2.6]; camAt(pos(al, 0, 5.4, 0.55), al, 38);
    rebanho(t, 0);
    _obj = ['ovelha', [OVELHA_P.G]]; _objMin = 0.15; _ovProt = 'perde';
  } else if (t < 22.98) {
    // ——— 09 · "você não deixa as noventa e nove e vai atrás da perdida até achar?": câmera FIXA; o pastor DEIXA o rebanho (que fica pastando) e sai andando para a
    //      ESQUERDA (≥ 1/3 da largura: regras 10/38/51), o cajado na mão, olhando para longe ———
    _cena = '09 deixa'; _foco = ['pastor']; _alt = 0.27; _dirKey = 'busca'; parab();
    amb('parab');
    const al = [PR0[0] - 0.6, 0.95, PR0[1]]; camAt(pos(al, 0, 7.0, 0.6), al, 40);
    rebanho(t, 0);
    const q = clamp((t - 20.85) / 1.9), x = lerp(PR0[0], PR0[0] - 1.2, q), anda = q > 0 && q < 1;
    P_('pastor', x, PR0[1], { e: t < 20.4 ? 'alegre' : 'serenoN', look: lerp(0.1, -0.5, ease(t, 20.2, 20.6)), ...(anda ? passo(t, 6.5) : {}), ...CAJ, cajado: true }); _pose.pastor.cajado = true;   // [revisão 1 · 10] o cajado continua na mão
    _partida = { pastor: proj(x, 1.0, PR0[1])[0] };
  } else if (t < 25.20) {
    // ——— 10 · "e é isso: o pastor vai mesmo,": o barranco de pedras (o morrote ao fundo); câmera FIXA; ele atravessa para a ESQUERDA, procurando ———
    _cena = '10 vai mesmo'; _foco = ['pastor']; _alt = 0.30; _dirKey = 'busca'; parab();
    amb('parab');
    const al = [PEDRAS_C.x + 4.15, 0.95, PEDRAS_C.z + 2.2]; camAt(pos(al, 0, 5.8, 0.5), al, 40);
    const q = clamp((t - 23.0) / 1.7), x = lerp(PEDRAS_C.x + 4.6, PEDRAS_C.x + 3.7, q), anda = q > 0 && q < 1;
    P_('pastor', x, PEDRAS_C.z + 2.2, { e: 'serenoN', look: -0.5 + 0.25 * Math.sin(t * 2.2), ...(anda ? passo(t, 6.5) : {}), ...CAJ, cajado: true }); _pose.pastor.cajado = true;
    _partida = { pastor: proj(x, 1.0, PEDRAS_C.z + 2.2)[0] };
  } else if (t < 27.72) {
    // ——— 11 · "não sossega, procura até encontrar.": de perto; olha para um lado e para o outro (procura); em "encontrar" (26,88) VIRA para a esquerda e se ilumina ———
    _cena = '11 procura'; _foco = ['pastor']; _alt = 0.40; parab();
    amb('parabC');
    const P11 = [PEDRAS_C.x + 2.6, PEDRAS_C.z + 2.2];
    closeA(P11, 25.20, 27.72, 8, 5, 3.55, 3.35, 1.3, 34, -0.05);
    const ko = ease(t, 26.6, 27.0), lk = t < 26.0 ? 0.5 * Math.sin((t - 25.2) * 4.2) : lerp(0.5 * Math.sin(0.8 * 4.2), -0.6, ko);
    P_('pastor', ...P11, { e: t < 25.6 ? 'serenoN' : t < 26.95 ? 'perplexo' : 'alegre', look: lk, cabeca: -4 * ko, ...CAJ, cajado: true }); _pose.pastor.cajado = true;
    _olhar = { k: 'pastor', lado: -1, a: 26.55, b: 27.05 };
  } else if (t < 29.80) {
    // ——— 12 · "quando acha, nada de bronca;": a OVELHA na laje, de cabeça erguida chamando; o pastor está diante da laje (ela logo atrás dele, à direita) e olha
    //      para ela com TERNURA (nada de cara brava); em "bronca" (29,12) LARGA o cajado, que cai no chão ao lado dele (revisão 1 · 10) ———
    _cena = '12 acha'; _foco = ['pastor']; _alt = 0.30; parab();
    amb('parab');
    const al = [LED.x - 0.1, 0.7, LED.z + 0.1]; camMove(t, 27.72, 29.80, pos(al, 28, 6.2, 1.9), pos(al, 25, 6.0, 1.8), al, al, 43);   // [v116 fix moldura] fov 40 → 43 (um pouco mais aberto, sem mexer na câmera): a ponta do cajado e a mão a ≥ 5% da linha INTERNA da moldura, e o arbusto da direita continua no plano
    bicho(OVELHA_P, LED.x, LED.z, OV_RY, t, { s: OV_S, y: LED_H, bale: 1 - ease(t, 28.6, 29.0) });
    const larga = t >= 29.0, kr = ease(t, 29.0, 29.35);   // [revisão 2 · 4] a mão SOLTA o cajado e o braço volta a pender (0,35 s, por fora: nunca no quadril)
    P_('pastor', ...PP, { e: t < 28.1 ? 'alegre' : 'ternura', look: 0.4, cabeca: 6 * ease(t, 28.1, 28.5), ...(larga ? { ...SOLTO_O, ...ikRamo(-1, ...arcoOmbro(-1, [95, 640], [179, 690], clamp((t - 29.0) / 0.35), 0.3), -1) } : { ...CAJ, cajado: true }) }); _pose.pastor.cajado = !larga;
    if (larga) { const k0 = _pose.pastor.arms; _pose.pastor.arms = { ...k0, ...CAJ }; largaCajado('pastor', t, 29.0, 29.35); _pose.pastor.arms = k0; }   // o 3D nasce onde o desenhado estava (a mão do CAJ)
    _obj = ['ovelha', [OVELHA_P.G]]; _objMin = 0.10; _ovProt = 'acha'; _semBronca = { k: 'pastor', desde: 28.1 };
  } else if (t < 31.22) {
    // ——— 13 · "ele pega a ovelha e coloca": mais perto, do outro lado; o cajado LARGADO no chão; a ovelha na laje AO LADO dele (à direita, à vista inteira). Em "pega"
    //      (30,00) a mão direita ENCOSTA na lã; ela SOBE ao lado dele até os ombros, as pernas penduram; a esquerda sai para o lado e sobe até a anca; em "coloca" as mãos
    //      descem pela lã até as pernas e as trazem, por cima do cinto, à frente do peito (revisão 2 · 1–3) ———
    _cena = '13 pega'; _foco = ['pastor']; _alt = 0.35; parab();
    amb('parabC');
    const S13 = 0.22, al0 = [PP[0] + 0.44 - S13 * 0.940, 0.95, PP[1] + 0.15 - S13 * 0.342], al = [PP[0] + 0.14, 0.95, PP[1] + 0.05]; camMove(t, 29.80, 31.22, pos(al0, -20, 5.0, 1.0), pos(al, -18, 4.9, 0.95), al0, al, 45, 40.5);   // no começo, ele E a ovelha ao lado; no fim, a ovelha nos ombros inteira   // [v116 fix moldura] o começo mais aberto (fov 45, era 38) e 22 cm para a esquerda no eixo da tela (mais que isso a caixa da ovelha passa dos 5% à direita); o fim com fov 40,5: o cajado largado inteiro e a ≥ 5% da linha INTERNA da moldura, sem cruzá-la
    cajadoNoChao();
    const pr = { e: t < 30.9 ? 'ternura' : 'alegre', look: 0.3 * (1 - ease(t, 30.6, 31.0)), cabeca: 4 * (1 - ease(t, 30.6, 31.0)) };
    P_('pastor', ...PP, { ...pr, ...pegaOvelha('pastor', ...PP, pr, t) }); posPatas13('pastor');
    _obj = ['ovelha', [OVELHA_P.G]]; _objMin = 0.10;
  } else if (t < 32.22) {
    // ——— 14 · "nos ombros, todo": de perto; a ovelha atravessada nos OMBROS (atrás do cartão), as PATAS cruzadas na frente do peito, de perfil, seguras pelas duas
    //      mãos desenhadas por cima delas (longe da barba: regra 199) ———
    _cena = '14 ombros'; _foco = ['pastor']; _alt = 0.40; parab();
    amb('parabC');
    closeA([PP[0] + 0.25, PP[1] - 0.04], 31.22, 32.22, 10, 9, 4.7, 4.55, 1.2, 34, -0.02);   // mirando um pouco à direita dele: a ovelha inteira no quadro
    const pr = { e: 'alegre', look: 0.2 };
    P_('pastor', ...PP, { ...pr, ...ombros('pastor', ...PP, pr, t) }); posPatas('pastor');
  } else if (t < 33.54) {
    // ——— 15a · "feliz, e chega em casa": câmera FIXA; em "feliz" (32,28) o sorriso aberto; ele chega andando para a DIREITA, com a ovelha nos ombros, até junto
    //      da PORTA de casa (o batente e a folha entreaberta à direita dele, longe da cabeça: revisão 1 · 6) ———
    _cena = '15a chega'; _foco = ['pastor']; _alt = 0.25; _dirKey = 'volta'; parab();
    amb('parab');
    const Xc = PORTA_P[0] - 0.7 - 0.045, al = [Xc, 0.95, CASA_PP[1] - 0.15]; camAt(pos(al, 0, 7.6, 0.35), al, 40);   // [v116 fix moldura] 4,5 cm para a esquerda: a orelha a ≥ 5% da linha INTERNA
    const q = clamp((t - 32.35) / 0.8), x = lerp(PORTA_P[0] - 1.6, PORTA_P[0] - 1.15, q), anda = q > 0 && q < 1;
    const pr = { e: t < 32.84 ? fA(32.28, 32.84) : 'alegre', look: 0.3, ...(anda ? passo(t, 6.5) : {}) };
    P_('pastor', x, CASA_PP[1], { ...pr, ...ombros('pastor', x, CASA_PP[1], pr, t) }); posPatas('pastor');
  } else if (t < 34.60) {
    // ——— 15b · "chamando geral:": os TRÊS vizinhos na porta deles (revisão 1 · 5) ouvem o CHAMADO dele (fora do quadro, à direita): em "chamando" (33,56) o
    //      primeiro vira a cabeça, em "geral" (34,00) os três já olham para ele, sorrindo ———
    _cena = '15b geral'; _foco = ['viz1', 'viz2', 'viz3']; _alt = 0.25; parab();
    amb('parab');
    const Xc = PORTA_P[0] - 2.46, al = [Xc, 0.95, -4.3]; camAt(pos(al, 0, 8.2, 0.35), al, 40);   // [revisão 2 · 6] entre as duas portas: as duas (com os batentes) inteiras FORA da moldura, nada fatiado
    for (const [k, d] of [['viz1', 0], ['viz2', 0.2], ['viz3', 0.3]]) { const kk = ease(t, 33.6 + d, 33.95 + d);
      P_(k, ...VIZ_G[k], { e: t < 33.9 + d ? 'serenoN' : 'alegre', look: lerp(-0.2, 0.55, kk), cabeca: 4 * kk }); }
    _grupo = { nome: 'os vizinhos (geral)', ks: ['viz1', 'viz2', 'viz3'], n: 3 };
  } else if (t < 36.10) {
    // ——— 16 · "'alegra comigo,": de perto, o pastor fala, feliz, a ovelha nos ombros ———
    _cena = '16 alegra'; _foco = ['pastor']; _alt = 0.40; parab();
    amb('parabC');
    closeA([CASA_P16[0] + 0.17, CASA_P16[1] + 0.1], 34.60, 36.10, -40, -37, 6.0, 5.8, 1.2, 34, -0.02);   // de perto, da esquerda: a porta (à direita dele) fica fora do quadro, nada atrás da cabeça
    const pr = { e: fA(34.69, 36.05), look: 0.45 };
    P_('pastor', ...CASA_P16, { ...pr, ...ombros('pastor', ...CASA_P16, pr, t) }); posPatas('pastor');
    _falam.push('pastor');
  } else if (t < 37.96) {
    // ——— 17 · "achei minha ovelha que tava perdida!'": os vizinhos se alegram com ele (as mãos abertas, palmas para cima), a ovelha nos ombros à vista ———
    _cena = '17 achei'; _foco = ['pastor', 'viz1', 'viz2']; _alt = 0.25; parab();
    amb('parab');
    const al = [PORTA_P[0] + 3.78 - 0.095, 0.95, CASA_PP[1] + 0.1]; camMove(t, 36.10, 37.96, pos(al, -2, 9.5, 0.35), pos(al, -1.5, 9.3, 0.35), al, al, 40);   // na parede da casa, à direita da porta; [revisão 2 · 6] a porta e o batente INTEIROS fora da moldura (nada fatiado pela borda)   // [v116 fix moldura] 9,5 cm para a esquerda: a orelha e a mão do vizinho da esquerda a ≥ 5% da linha INTERNA
    const pr = { e: fA(36.16, 37.9), look: -0.4 };
    P_('pastor', ...CASA_P17, { ...pr, ...ombros('pastor', ...CASA_P17, pr, t) }); posPatas('pastor');
    const ka = ease(t, 36.3, 36.8);
    P_('viz1', ...VIZ_F.viz1, { e: 'alegre', look: 0.5, cabeca: 3 * ka });   // a vizinha sorri; o vizinho abre as mãos (palmas para cima)
    P_('viz2', ...VIZ_F.viz2, { e: 'alegre', look: 0.5, ...abre(0.25 * ka) });
    _falam.push('pastor'); _festa = { ks: ['viz1', 'viz2'], desde: 36.8 };
    _grupo = { nome: 'vizinhos', ks: ['viz1', 'viz2'], n: 2 };
  } else if (t < 39.84) {
    // ——— 18 · [fim da parábola] "e jesus fecha com uma dessas": a volta ao rosto de Jesus (regra 59), sereno, a palma direita para os fariseus ———
    _cena = '18 fecha'; _foco = ['jesus']; _alt = 0.40;
    amb('ruaC');
    closeA(JR, 37.96, 39.84, -6, -4, 3.3, 3.1, 1.3, 34, -0.08);
    P_('jesus', ...JR, { e: fA(38.16, 39.8), look: 0.55, cabeca: 4, ...FALA_JD });   // [revisão 1 · 11] olhos abertos (o fC tinha pálpebras caídas)
    _falam.push('jesus');
  } else if (t < 41.26) {
    // ——— 19 · "que deixa o povo sem graça:": os três de turbante, SEM GRAÇA: baixam o olhar, desviam o rosto ———
    _cena = '19 sem graca'; _foco = ['far1', 'far2', 'far3']; _alt = 0.25;
    amb('rua');
    const al = [FAR.far2[0], 1.0, FAR.far2[1]]; camMove(t, 39.84, 41.26, pos(al, -14, 7.4, 0.85), pos(al, -12, 7.2, 0.85), al, al, 38);
    const kg = ease(t, 40.0, 40.45);
    for (const [k, sd] of [['far1', -1], ['far2', 1], ['far3', 1]]) P_(k, ...FAR[k], { e: t < 40.05 ? 'perplexo' : 'confuso', look: lerp(-0.4, 0.45 * sd, kg), queixo: 0.3 * kg });
    _semGraca = { ks: ['far1', 'far2', 'far3'], desde: 40.5 };
    _grupo = { nome: 'o povo', ks: ['far1', 'far2', 'far3'], n: 3 };
  } else if (t < 43.26) {
    // ——— 20 · "'no céu é mais alegria": Jesus de perto, um pouco de baixo; em "céu" (41,60) ERGUE o rosto, as pupilas no centro (revisão 2 · 5) e uma luz suave e
    //      quente vem de FORA do quadro, de cima e de trás dele (revisão 1 · 13: nada de disco; a câmera alta deixa pouco céu) ———
    _cena = '20 ceu'; _foco = ['jesus']; _alt = 0.40;
    amb('ruaC');
    const al = [JR[0], 1.3, JR[1]]; camMove(t, 41.26, 43.26, pos(al, -4, 3.9, 0.45), pos(al, -2, 3.75, 0.45), al, al, 36);   // ALTA: as ameias bem acima da cabeça (regra 139), pouco céu
    const ku = ease(t, 41.35, 41.6);
    P_('jesus', ...JR, { e: fA(41.33, 43.2), look: 0.2 * (1 - ku), ergue: 0.8 * ku, cima: 0 });   // [revisão 2 · 5] ERGUE a cabeça; as pupilas no CENTRO (no alto do olho arregalado = revirar: regra 71)
    _falam.push('jesus');
    // a luz: dois brilhos 'p' largos ATRÁS dele (1,6 m) e ACIMA da borda de cima do quadro (o centro sempre fora: regra 28), entrando depois de "céu"
    const kl = ease(t, 41.6, 42.2); if (kl > 0) { const B = atras(poseCartao('jesus', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.28 * kl, 3.0); glowT('p', B.x + 0.9, B.y + 0.5, B.z, 4.0, 0.16 * kl, 2.4); }   // [revisão 1] luz suave: o corte para o 21 fica ≤ 30 de brilho [revisão 2: 0,28/0,16, o rosto erguido clareia um pouco: não piorar o 27,2]
  } else if (t < 45.12) {
    // ——— 21 · "por um pecador que se arrepende": o publicano de perto, a cabeça baixa, a mão deitada no peito; em "arrepende" (44,04) ergue o rosto, aliviado ———
    _cena = '21 arrepende'; _foco = ['pub1']; _alt = 0.40;
    amb('ruaC');
    closeA(PUB.pub1, 43.26, 45.12, -8, -6, 3.0, 2.85, 1.2, 34, -0.05);
    const ke = ease(t, 44.1, 44.6);
    P_('pub1', ...PUB.pub1, { e: t < 44.3 ? 'sad' : 'serenoN', look: 0.2, queixo: 0.35 * (1 - ke), ergue: 0.2 * ke, ...peitoS(ease(t, 43.4, 43.9)) });
    _arrepende = { k: 'pub1', a: 44.0, b: 44.7 };
  } else if (t < 47.86) {
    // ——— 22 · "do que por noventa e nove justos que não precisam'": os três de turbante, eretos, o queixo erguido (se acham justos), sérios ———
    _cena = '22 justos'; _foco = ['far1', 'far2', 'far3']; _alt = 0.25;
    amb('rua');
    const al = [FAR.far2[0], 1.0, FAR.far2[1]]; camMove(t, 45.12, 47.86, pos(al, 16, 7.8, 0.85), pos(al, 13, 7.6, 0.85), al, al, 38);
    for (const k of ['far1', 'far2', 'far3']) P_(k, ...FAR[k], { e: 'neutral', look: -0.3, ergue: 0.2 });
    _grupo = { nome: 'justos', ks: ['far1', 'far2', 'far3'], n: 3 };
  } else if (t < 50.60) {
    // ——— 23a · "no fim, fica aquela sensação quieta": o publicano de perto, calmo; em "sensação" (49,16) ergue o rosto e olha para Jesus (à direita, fora do quadro) ———
    _cena = '23a quieta'; _foco = ['pub1']; _alt = 0.40;
    amb('ruaC');
    closeA(PUB.pub1, 47.86, 50.60, -10, -6, 3.0, 2.85, 1.2, 34, -0.05);
    const ke = ease(t, 49.1, 49.6);
    P_('pub1', ...PUB.pub1, { e: 'serenoN', look: lerp(-0.1, 0.55, ke), queixo: 0.2 * (1 - ke), ergue: 0.12 * ke, cabeca: 5 * ke });
    _olhar = { k: 'pub1', lado: 1, a: 49.05, b: 49.65 };
  } else {
    // ——— 23b · "de que ninguém some sem ser notado.": Jesus e o publicano; em "some" (51,2) Jesus VIRA para ele e, em "notado" (52,00), sorri para ele;
    //      o publicano sorri de volta ———
    _cena = '23b notado'; _foco = ['jesus', 'pub1']; _alt = 0.30;
    amb('rua');
    const al = [(JR[0] + PUB.pub1[0]) / 2, 1.0, (JR[1] + PUB.pub1[1]) / 2]; camMove(t, 50.60, DUR, pos(al, -3, 5.6, 0.3), pos(al, -1, 5.3, 0.3), al, al, 38);
    const ko = ease(t, 51.3, 51.75);
    const pisca = t < 52.4 ? {} : { blink: false };
    P_('jesus', ...JR, { e: t < 51.95 ? 'alegre' : fA(52.0, 52.7), look: lerp(0.25, -0.6, ko), cabeca: -4 * ko, ...pisca });
    P_('pub1', ...PUB.pub1, { e: t < 51.9 ? 'serenoN' : 'alegre', look: 0.5, ...pisca });
    _olhar = { k: 'jesus', lado: -1, a: 51.2, b: 51.8 };
  }
