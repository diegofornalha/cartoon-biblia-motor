  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  MONTE2.visible = false; MONTE2_CEN.fixo = false;
  if (t < 3.18) {
    // ——— 01 · "o senhor tá ali, olhando o povo e a vida tá seguindo,": a rua; três do povo caminham para a DIREITA (a câmera acompanha); a LUZ do Senhor vem do ALTO,
    //      de fora do quadro (nunca disco: regra 28) ———
    _cena = '01 povo'; _foco = ['pv1', 'pv2', 'pv3']; _alt = 0.25;
    amb('rua');
    const gx = RX + 0.2 + 1.8 * t / 3.18, al = [RX + 0.22, 1.05, 0.55], al1 = [RX + 2.02, 1.05, 0.55]; camMove(t, 0, 3.18, pos(al, 1, 8.6, 0.35), pos(al1, 1, 8.6, 0.35), al, al1, 38);
    P_('pv1', gx - 0.86, 0.85, { e: 'alegre', look: 0.45, ...passo(t, 6.5) });
    P_('pv2', gx, 0.35, { e: 'alegre', look: 0.4, ...passo(t, 6.5, 1.3) });
    P_('pv3', gx + 0.95, 0.62, { e: 'alegre', look: 0.4, ...passo(t, 6.5, 2.4) });
    _grupo = { nome: 'o povo', ks: ['pv1', 'pv2', 'pv3'], n: 3 };
    luzMuro(muroX(al, 1, 8.6, 38, 0.28)); _luzFala = { desde: 0 };
  } else if (t < 6.74) {
    // ——— 02 · "mas ele já vem com aquele clima de 'atenção, vai virar'.": a mulher e o ancião de perto; em "atenção" (5,00) PARAM e ERGUEM o rosto (as pupilas no
    //      centro: regra 71), a luz do alto cresce devagar (≤ 30 de brilho em 0,5 s: regra 15) ———
    _cena = '02 atencao'; _foco = ['pv2', 'anc1']; _alt = 0.30;
    amb('rua');
    const al = [RX + 0.78, 1.1, 0.55]; camMove(t, 3.18, 6.74, pos(al, -8, 5.7, 0.25), pos(al, -5, 5.5, 0.25), al, al, 38);
    P_('pv2', ...PV.pv2, { e: t < 5.05 ? 'alegre' : 'perplexo', look: 0.3 * (1 - ease(t, 5.05, 5.5)), ergue: 0.7 * ease(t, 5.05, 5.5) });
    P_('anc1', ...PV.anc1, { e: t < 5.1 ? 'serenoN' : 'perplexo', look: -0.3 * (1 - ease(t, 5.1, 5.55)), ergue: 0.6 * ease(t, 5.1, 5.55) });
    luzMuro(muroX(al, -8, 5.7, 38, 0.0), FEIXE_O * (0.75 + 0.25 * ease(t, 4.9, 6.4))); _luzFala = { desde: 0 };
  } else if (t < 8.00) {
    // ——— 03 · "ele chega e manda:": aberto; o FEIXE desce de fora do quadro LONGE, atrás do vão entre pv1 e pv2, em "chega" (6,92–7,24); a POÇA pousa quando ele
    //      chega; o povo vira o rosto para ele ———
    _cena = '03 chega'; _foco = ['pv1', 'pv2', 'anc1']; _alt = 0.25;
    amb('rua');
    const al = [RX - 0.05, 1.2, 0.5]; camAt(pos(al, 0, 8.8, 0.3), al, 40);
    const kv = ease(t, 7.0, 7.4);
    P_('pv1', ...PV.pv1, { e: 'perplexo', look: 0.5 * kv, ergue: 0.3 });
    P_('pv2', ...PV.pv2, { e: 'perplexo', look: -0.5 * kv, ergue: 0.3 });
    P_('anc1', ...PV.anc1, { e: 'perplexo', look: -0.5 * kv, ergue: 0.3 });
    _grupo = { nome: 'o povo', ks: ['pv1', 'pv2', 'anc1'], n: 3 };
    feixeChao(F03[0], F03[1], FEIXE_O, ease(t, 6.92, 7.24), ease(t, 7.2, 7.55)); _luzFala = { desde: 0 };
  } else if (t < 10.36) {
    // ——— 04 · "'guardem o direito e pratiquem a justiça,": o ancião e o homem de perto; em "guardem" (8,00) o ancião põe a mão DEITADA no peito; em "justiça" (9,46) o
    //      homem acena com a cabeça, decidido; a luz atrás deles (contraluz) ———
    _cena = '04 justica'; _foco = ['anc1', 'pv1']; _alt = 0.40;
    amb('ruaC');
    const A4 = [RX + 0.45, 0.55], B4 = [RX - 0.45, 0.45], al = [RX, 1.2, 0.5]; camMove(t, 8.0, 10.36, pos(al, 6, 5.9, 0.15), pos(al, 3, 5.7, 0.15), al, al, 36);
    const kp = ease(t, 8.0, 8.45), ac = t > 9.46 && t < 9.95 ? 14 * Math.sin(Math.PI * (t - 9.46) / 0.49) : 0;
    P_('anc1', ...A4, { e: t < 8.3 ? 'perplexo' : 'serenoN', look: -0.4, queixo: 0.2, ...peitoB(kp) });   // (sem _maoPeito: a regra da mão ALTA no peito de 110 bate na da barba longa, regra 199; a mão fica no peito, 3% abaixo da barba)
    P_('pv1', ...B4, { e: t < 8.35 ? 'perplexo' : 'serenoN', look: 0.4, aceno: ac });
    contraluz('anc1', 0.8); contraluz('pv1', 0.8); _luzFala = { desde: 0 };
  } else if (t < 12.38) {
    // ——— 05 · "porque minha salvação tá pra chegar'.": a mulher de perto; em "salvação" (10,84) ERGUE o rosto e sorri; o contraluz cresce atrás dela ———
    _cena = '05 salvacao'; _foco = ['pv2']; _alt = 0.40;
    amb('ruaC');
    closeA(PV.pv2, 10.36, 12.38, -6, -3, 3.2, 3.0, 1.25, 34, -0.02);
    const ku = ease(t, 10.84, 11.3);
    P_('pv2', ...PV.pv2, { e: t < 10.95 ? 'serenoN' : 'alegre', look: 0.1, ergue: 0.6 * ku });
    contraluz('pv2', 0.6 + 0.4 * ku); _luzFala = { desde: 0 };
  } else if (t < 15.46) {
    // ——— 06 · "e do nada ele puxa os estrangeiros pra conversa, tipo:": três ESTRANGEIROS de povos diferentes; em "puxa" (12,98) o FEIXE desce LONGE, atrás do vão
    //      entre eles; em "estrangeiros" (13,42) eles VIRAM a cabeça e os olhos para a luz (regra 131) ———
    _cena = '06 estrangeiros'; _foco = ['es1', 'es2', 'es4']; _alt = 0.25;
    amb('rua');
    const al = [EX - 0.05, 1.2, 0.5]; camAt(pos(al, 0, 8.8, 0.3), al, 40);
    for (const [k, d, lado] of [['es1', 0, 1], ['es2', 0.08, -1], ['es4', 0.16, -1]]) { const kk = ease(t, 13.42 + d, 13.85 + d);
      P_(k, ...ES06[k], { e: t < 13.42 + d ? 'serenoN' : 'perplexo', look: lado * 0.55 * kk, cabeca: lado * 4 * kk }); }
    _olhar = { k: 'es1', lado: 1, a: 13.4, b: 13.9 };
    _grupo = { nome: 'os estrangeiros', ks: ['es1', 'es2', 'es4'], n: 3 };
    feixeChao(F06[0], F06[1], FEIXE_O, ease(t, 12.98, 13.3), ease(t, 13.25, 13.6)); _luzFala = { desde: 0 };
  } else if (t < 18.48) {
    // ——— 07 · "'vocês que se unem a mim pra servir e amar meu nome…": dois estrangeiros de perto; em "unem" (16,12) põem a mão DEITADA no peito (a adesão de quem
    //      se une ao Senhor); em "amar" (17,44) sorriem; no fim a mão desce ———
    _cena = '07 unem'; _foco = ['es1', 'es2']; _alt = 0.40;
    amb('ruaC');
    const al = [(P07.es1[0] + P07.es2[0]) / 2, 1.2, 0.56]; camMove(t, 15.46, 18.48, pos(al, -8, 6.2, 0.15), pos(al, -5, 6.0, 0.15), al, al, 36);
    for (const [k, d] of [['es1', 0], ['es2', 0.1]]) { const kj = ease(t, 15.95 + d, 16.4 + d) * (1 - ease(t, 17.9, 18.35));
      P_(k, ...P07[k], { e: t < 15.8 ? 'perplexo' : t < 17.44 + d ? 'serenoN' : 'alegre', look: k === 'es1' ? -0.3 : -0.45, ...peitoB(kj) }); }
    contraluz('es1', 0.7); contraluz('es2', 0.7); _luzFala = { desde: 0 };
  } else if (t < 19.98) {
    // ——— 08 · "vem cá'. aí ele:": câmera FIXA; em "vem" (18,48) os três dão alguns passos para a ESQUERDA, na direção da luz (que vem do alto, à esquerda) ———
    _cena = '08 vem'; _foco = ['es1', 'es2', 'es4']; _alt = 0.25;
    amb('rua');
    const al = [EX + 0.35, 1.2, 0.55]; camAt(pos(al, -3, 8.7, 0.3), al, 40);
    for (const [k, d] of [['es1', 0], ['es2', 0.1], ['es4', 0.2]]) { const q = clamp((t - 18.55 - d) / 0.85), anda = q > 0 && q < 1;
      P_(k, ES[k][0] - 0.5 * q, ES[k][1], { e: 'alegre', look: -0.5, ...(anda ? passo(t, 7, d * 9) : {}) }); }
    _grupo = { nome: 'os estrangeiros', ks: ['es1', 'es2', 'es4'], n: 3 };
    luzMuro(muroX(al, -3, 8.7, 40, -0.45)); _luzFala = { desde: 0 };
  } else if (t < 22.26) {
    // ——— 09 · "'só não vacila: guarda o sábado,": o estrangeiro ruivo na BANCA dele, as mãos no tampo (o trabalho); em "guarda" (21,20) ele TIRA as mãos do tampo
    //      e dá um passo para TRÁS, sorrindo, as mãos soltas: o descanso do sábado ———
    _cena = '09 sabado'; _foco = ['es3']; _alt = 0.30;
    amb('ruaC');
    MESA_RG.visible = true;
    const al = [ES3B[0] + 0.3, 0.95, ES3B[1] + 0.4]; camMove(t, 19.98, 22.26, pos(al, 8, 4.6, 0.45), pos(al, 5, 4.4, 0.45), al, al, 38);
    const kb = clamp((t - 21.3) / 0.75), Z3 = ES3B[1] - 0.85 * kb, anda3 = kb > 0 && kb < 1;
    preCartao('es3', ES3B[0], Z3);
    poeAdereco(CESTO_H, V3(MESA_R.x + 0.55, MESA_RH + 0.156, MESA_R.z - 0.12), L, 'c');   // o cesto de pães PARADO na metade direita do tampo, LONGE das mãos (o 'banco' da A3)
    // [rev. 1] as mãos APOIADAS no tampo, cada uma do SEU lado do corpo (u 172/428, fora da faixa da virilha 195–405), os braços quase retos: o cotovelo fica a menos de
    //   10 px da vertical do ombro (nunca para dentro do tronco: nada de antebraço em X, regras 77/188; nunca para fora: regra do quadril)
    const PL = poseCartao('es3', 172, 685), PR = poseCartao('es3', 428, 685); PL.z += ES3B[1] - Z3; PR.z += ES3B[1] - Z3;   // os pontos de apoio ficam NO TAMPO (não andam com ele)
    const noTampo = { ...SOLTO_O, ...ikRamo(-1, 172, 685, 1), ...ikRamo(1, 428, 685, -1) }, kr = ease(t, 21.2, 21.6);
    const kd9 = ease(t, 21.9, 22.22), arms = kr <= 0 ? noTampo : kd9 <= 0 ? { ...misturaPose(noTampo, ABRE_A, kr), ...(kr > 0.5 ? { concha: true } : {}) } : { ...reta(ABRE_A, SOLTO_O, kd9), ...(kd9 < 0.5 ? { concha: true } : {}) };   // em "guarda" larga o tampo e ABRE as mãos, palmas para cima (o descanso); antes do corte as baixa (nada de mão erguida que cai no corte)
    P_('es3', ES3B[0], Z3, { e: t < 21.3 ? 'serenoN' : 'alegre', look: 0.15, queixo: 0.2 * (1 - kr), ...arms, ...(anda3 ? passo(t, 6) : {}) });
    _sabado = { k: 'es3', solta: 21.2, PL, PR };
  } else if (t < 24.94) {
    // ——— 10 · "não profana, e fica firme na minha aliança',": os quatro estrangeiros juntos; em "não profana" (22,40) o de turbante nega com a cabeça; em "firme"
    //      (23,42) põem a mão DEITADA no peito, eretos; em "aliança" (24,08) a luz do alto cresce ———
    _cena = '10 alianca'; _foco = ['es1', 'es2', 'es4', 'es3']; _alt = 0.25;
    amb('rua');
    const al = [EX + 0.55, 1.2, 0.55]; camMove(t, 22.26, 24.94, pos(al, 3, 9.15, 0.3), pos(al, 1, 9.05, 0.3), al, al, 40);
    const ng = t > 22.4 && t < 22.95 ? 22 * Math.sin(2 * Math.PI * (t - 22.4) / 0.55) : 0;
    for (const [k, d] of [['es1', 0], ['es2', 0.1], ['es4', 0.18], ['es3', 0.06]]) { const kp = ease(t, 23.3 + d, 23.75 + d);
      P_(k, ...ES10[k], { e: k === 'es3' && t < 22.6 ? 'alegre' : 'serenoN', look: -0.2, nega: k === 'es1' ? ng : 0, ...(k === 'es3' || k === 'es1' ? peitoB3(kp) : peitoB(kp)) }); }
    _grupo = { nome: 'os estrangeiros', ks: ['es1', 'es2', 'es4', 'es3'], n: 4 };
    luzMuro(muroX(al, 3, 9.15, 40, 0.0), FEIXE_O * (0.8 + 0.2 * ease(t, 23.9, 24.6))); _luzFala = { desde: 0 };
  } else if (t < 27.64) {
    // ——— 11 · "e dá pra sentir que isso é a condição real da coisa.": a estrangeira de véu vermelho, de perto, acena devagar com a cabeça, séria e serena ———
    _cena = '11 condicao'; _foco = ['es2']; _alt = 0.40;
    amb('ruaC');
    closeA(ES10.es2, 24.94, 27.64, 10, 7, 3.1, 2.95, 1.25, 34, -0.02);
    const ac = t > 26.1 && t < 26.8 ? 12 * Math.sin(Math.PI * (t - 26.1) / 0.7) : 0;
    P_('es2', ...ES10.es2, { e: 'serenoN', look: -0.25, aceno: ac, ...PEITO_B });
    contraluz('es2', 0.7); _luzFala = { desde: 0 };
  } else if (t < 31.08) {
    // ——— 12 · "e fica aquele suspense, porque estrangeiro sempre fica pensando": o de turbante, sozinho e mais longe, olha para baixo, inseguro; SEM a luz ———
    _cena = '12 suspense'; _foco = ['es1']; _alt = 0.40;
    amb('ruaC');
    const P12 = [EX - 3.6, 0.9];
    closeA(P12, 27.64, 31.08, 14, 10, 4.5, 4.3, 1.15, 34, -0.02);
    P_('es1', ...P12, { e: 'sad', look: 0.2, queixo: 0.45 });
  } else if (t < 33.56) {
    // ——— 13 · "'tá, mas eu vou ser aceito mesmo?',": de outro lado; ele ERGUE o rosto para a luz e abre as mãos, palmas para cima (súplica) em "aceito"; no fim as
    //      mãos descem ———
    _cena = '13 aceito'; _foco = ['es1']; _alt = 0.45;
    amb('ruaC');
    const P12 = [EX - 3.6, 0.9];
    closeA(P12, 31.08, 33.56, -22, -18, 3.2, 3.1, 1.3, 34, -0.02);
    const ku = ease(t, 31.6, 32.2), kr = ease(t, 32.0, 32.5) * (1 - ease(t, 33.15, 33.5));
    P_('es1', ...P12, { e: t < 32.44 ? 'sad' : 'perplexo', look: -0.1, queixo: 0.45 * (1 - ku), ergue: 0.55 * ku, ...ROGA(kr) });
    contraluz('es1', 0.55 + 0.45 * ku); _luzFala = { desde: 0 };
  } else if (t < 36.00) {
    // ——— 14 · "e ele corta: 'eu levo pro meu santo monte": a estrada ao pé do MONTE; câmera FIXA; os dois andam para a DIREITA, para o monte; lá no alto a casa de
    //      oração, com a luz do Senhor descendo sobre ela de fora do quadro ———
    _cena = '14 monte'; _foco = ['es1', 'es2']; _alt = 0.25;
    amb('rua'); MONTE2.visible = true; MONTE2_CEN.fixo = true;
    const al = [MX2 + 0.0, 1.9, 0.3]; camAt(pos(al, 0, 8.6, -0.1), al, 40);
    const q = clamp((t - 33.56) / 2.44);
    for (const [k, x0, dz, ph] of [['es1', -0.25, 0.55, 0], ['es2', -1.1, 0.15, 1.1]]) P_(k, MX2 + x0 + 1.35 * q, dz, { e: t < 34.72 ? 'perplexo' : 'alegre', look: 0.5, ...passo(t, 7, ph) });
    _grupo = { nome: 'os estrangeiros', ks: ['es1', 'es2'], n: 2 };
    _dirKey = 'monte'; _partida = { es1: proj(MX2 - 0.25 + 1.35 * q, 1.0, 0.55)[0], es2: proj(MX2 - 1.1 + 1.35 * q, 1.0, 0.15)[0] };   // a caminhada para o monte: ≥ 1/3 da largura, para a DIREITA (regras 38/104)
    feixeEm(V3(MX2 + 2, 12.6, -31.8), FEIXE_O, 1); _luzFala = { desde: 0 };
  } else if (t < 38.44) {
    // ——— 15 · "e alegro na minha casa de oração'.": no pátio, diante da PORTA da casa (um de cada lado, o arco livre); em "alegro" (36,26) abrem as mãos (palmas para
    //      cima, à altura do peito) sorrindo; em "oração" (37,40) erguem o rosto para a luz ———
    _cena = '15 alegro'; _foco = ['es1', 'es2']; _alt = 0.28;
    amb('rua');
    const al = [PORTA_O[0], 1.55, PORTA_O[1] + 6.52], lk = [al[0], 1.05 + 0.0875 * 7.6, al[2]]; camMove(t, 36.0, 38.44, pos(al, -1, 7.7, 1.05 - al[1]), pos(al, 1, 7.5, 1.05 - al[1]), lk, lk, 40);   // olho baixo (1,05 m) e 5° para cima   // [rev. 1] a câmera olha um pouco para CIMA: o céu por cima do telhado
    for (const [k, d] of [['es1', 0], ['es2', 0.12]]) { const ka = ease(t, 36.26 + d, 36.7 + d), ku = ease(t, 37.4 + d, 37.9 + d);
      P_(k, ...PD[k], { e: 'alegre', look: (k === 'es1' ? 0.3 : -0.3) * (1 - ku), ergue: 0.5 * ku, ...abre(ka) }); }
    luzCasa(-3.4); _luzFala = { desde: 0 };
  } else if (t < 41.02) {
    // ——— 16 · "ele ainda crava: 'os sacrifícios de vocês": de perto, o de turbante junto do ALTAR com a oferta (pães, frutas, a jarra); em "sacrifícios" (39,90) ele
    //      estende a palma PARA CIMA para a oferta ———
    _cena = '16 sacrificios'; _foco = ['es1']; _alt = 0.30;
    amb('ruaC');
    const al = [ALTAR.x - 0.5, 1.05, ALTAR.z + 0.4]; camMove(t, 38.44, 41.02, pos(al, 2, 5.5, 0.25), pos(al, 0, 5.35, 0.25), al, al, 40);
    const k1 = ease(t, 39.6, 40.1);
    P_('es1', ...AL16, { e: 'alegre', look: 0.45, ...(k1 > 0 ? reta(abre(1), OFERECE_D, k1) : abre(1)), ...(k1 > 0.5 ? { concha: 'd' } : {}) });
    _obj = ['oferta', [OFERTA]]; _objMin = 0.10;
  } else if (t < 43.22) {
    // ——— 17 · "vão ser aceitos no meu altar'.": aberto, olhando um pouco para CIMA (o céu por cima da casa); o FEIXE desce do céu e pousa numa POÇA ao LADO do altar
    //      (à direita, sem cruzar a oferta: rev. 1) em "aceitos" (41,48); o de turbante, à esquerda do altar, ergue o rosto feliz e baixa a mão ———
    _cena = '17 aceitos'; _foco = ['es1']; _alt = 0.25;
    amb('rua');
    const al = [ALTAR.x + 0.1, 1.45, ALTAR.z + 0.4], lk = [al[0], 1.05 + 0.0875 * 8.4, al[2]]; camMove(t, 41.02, 43.22, pos(al, -2, 8.6, 1.05 - al[1]), pos(al, 0, 8.4, 1.05 - al[1]), lk, lk, 40);
    const ku = ease(t, 41.6, 42.1), kb = ease(t, 42.4, 42.9);
    P_('es1', ...AL.es1, { e: 'alegre', look: 0.4 * (1 - ku), ergue: 0.5 * ku, ...(kb > 0 ? reta(OFERECE_D, SOLTO_O, kb) : OFERECE_D) });
    feixeChao(ALTAR.x + 1.2, ALTAR.z - 0.15, FEIXE_O, 0.3 + 0.7 * ease(t, 41.02, 41.45), ease(t, 41.4, 41.8));
    _oferta = { desde: 41.48 }; _luzFala = { desde: 0 };
  } else if (t < 45.68) {
    // ——— 18 · "e fecha com a frase que muda o tom de tudo:": o povo ACOLHE os estrangeiros no pátio: o ancião estende a palma para o de turbante (à direita); em "muda
    //      o tom" (44,26) todos sorriem ———
    _cena = '18 acolhe'; _foco = ['es2', 'pv2', 'anc1', 'es1']; _alt = 0.25;
    amb('rua');
    const al = [OX + 0.21, 1.5, -1.43], lk = [al[0], 1.05 + 0.0875 * 9.1, al[2]]; camMove(t, 43.22, 45.68, pos(al, 2, 9.15, 1.05 - al[1]), pos(al, 0, 9.05, 1.05 - al[1]), lk, lk, 40);
    const ka = ease(t, 43.6, 44.1);
    P_('es2', ...PO.es2, { e: 'alegre', look: 0.4 }); P_('pv2', ...PO.pv2, { e: t < 44.3 ? 'serenoN' : 'alegre', look: 0.4 });
    P_('anc1', ...PO.anc1, { e: t < 44.26 ? 'serenoN' : 'alegre', look: 0.5, ...reta(SOLTO_O, ACOLHE_D, ka), ...(ka > 0.5 ? { concha: 'd' } : {}) });
    P_('es1', ...PO.es1, { e: 'alegre', look: -0.5 });
    _grupo = { nome: 'o povo e os estrangeiros', ks: ['es2', 'pv2', 'anc1', 'es1'], n: 4 };
    luzCasa(-2.4, FEIXE_O * (0.85 + 0.15 * ease(t, 44.2, 45.2))); _luzFala = { desde: 0 };
  } else if (t < 47.54) {
    // ——— 19 · "'minha casa vai ser chamada casa de oração": de perto, o ancião do povo e o estrangeiro JUNTOS rezam: a mão no peito, o rosto erguido para a luz ———
    _cena = '19 casa'; _foco = ['anc1', 'es1']; _alt = 0.40;
    amb('ruaC');
    const al = [(PO.anc1[0] + PO.es1[0]) / 2, 1.2, -1.42], lk = [al[0], 1.05 + 0.0875 * 5.4, al[2]]; camMove(t, 45.68, 47.54, pos(al, -6, 5.5, 1.05 - al[1]), pos(al, -4, 5.3, 1.05 - al[1]), lk, lk, 38);
    const kd = ease(t, 45.68, 45.95), kj = ease(t, 45.95, 46.4), kj1 = ease(t, 45.8, 46.25);
    P_('anc1', ...PO.anc1, { e: 'alegre', look: 0.2, ergue: 0.4 * kj, ...(kj > 0 ? peitoB3(kj) : reta(ACOLHE_D, SOLTO_O, kd)) });
    P_('es1', ...PO.es1, { e: 'alegre', look: -0.2, ergue: 0.4 * kj1, ...peitoB3(kj1) });
    luzCasa(1.0); _luzFala = { desde: 0 };
  } else {
    // ——— 20 · "pra todos os povos'.": a casa de oração no alto do quadro e os quatro rezando juntos no pátio (a mão no peito, o rosto erguido); a câmera sobe devagar ———
    _cena = '20 todos'; _foco = ['es2', 'pv2', 'anc1', 'es1']; _alt = 0.25;
    amb('rua');
    const al = [OX + 0.21, 1.75, -1.43]; camMove(t, 47.54, DUR, pos(al, 1, 9.15, 1.05 - al[1]), pos(al, -1, 9.2, 1.3 - al[1]), [al[0], 1.05 + 0.0875 * 9.15, al[2]], [al[0], 1.3 + 0.105 * 9.2, al[2]], 40);   // [rev. 1] olhando para CIMA: o céu e a luz por cima da casa no clímax
    for (const k of Object.keys(PO)) P_(k, ...PO[k], { e: 'alegre', look: 0, ergue: 0.4, ...(k === 'anc1' || k === 'es1' ? PEITO_B3 : PEITO_B) });
    _grupo = { nome: 'todos os povos', ks: Object.keys(PO), n: 4 };
    luzCasa(-2.4); _luzFala = { desde: 0 };
  }
