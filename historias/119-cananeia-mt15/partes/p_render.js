  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const RUA = { jesus: J, d1: D1, d4: D4 };
  const rua = (p = {}, posFn = null) => grp(RUA, p, {}, posFn);
  if (t < 2.70) {
    // ——— 01 · "tem uma mulher cananeia ali na região de tiro e sidom,": a CANANEIA (manto púrpura de Tiro, véu laranja) ao lado da PORTA de casa, aflita; olha para dentro de casa
    //      (para a filha) e junta as mãos baixas, preocupada; a câmera se aproxima devagar ———
    _cena = '01 cananeia'; _foco = ['cana']; _alt = 0.40;
    amb('cafarP');
    closeA(CP, 0, 2.70, -8, -6, 3.35, 3.2, 1.2);
    const ko = ease(t, 0.9, 1.4);
    P_('cana', ...CP, { e: t < 1.9 ? 'sad' : 'angustia', look: -0.45 * ease(t, 1.5, 1.9), cabeca: -4 * ease(t, 1.5, 1.9), ...JUNTA(ko) });
  } else if (t < 5.50) {
    // ——— 02 · "vivendo o desespero total porque a filha tá cruelmente": o QUARTO, do alto (câmera ≥ 35°): a FILHA deitada no catre, triste e cansada, com o suor da febre
    //      (nada assustador: o "demônio" não aparece); a mãe EM PÉ ao lado, as mãos postas; em "filha" (4,54) ela VIRA o rosto para a menina ———
    _cena = '02 filha'; _foco = ['cana']; _alt = 0.25; _fora = false; _deitado = true; MESA_G.visible = false;   // [revisão v111 · regra 68] a mesa da metáfora fica fora do quarto (a borda cortava a tábua)
    amb('quartoA');
    const al = [TX + 0.3, 0.95, 0.1];
    camMove(t, 2.70, 5.50, pos(al, 2, 5.7, 3.75), pos(al, 2, 5.5, 3.6), al, al, 46);
    catre({ th: -1.47, p: { e: 'sad', blink: false, look: 0.15, suorTesta: 1, ...SOLTO_O } }, L);
    const kl = ease(t, 4.45, 4.9);
    P_('cana', ...QM, { e: 'angustia', look: -0.62 * kl, cabeca: -5 * kl, ...ORA_B });
    _olhar = { k: 'cana', lado: -1, a: 4.4, b: 4.95 };
    _inteiros = [['catre', [CAMA2D.m]]];
  } else if (t < 7.13) {
    // ——— 03 · "atormentada por um demônio.": a mãe de perto, no quarto (o demônio NUNCA aparece): as mãos postas, aflita; no fim (6,45) ergue o rosto, procurando ajuda ———
    _cena = '03 resolva'; _foco = ['cana']; _alt = 0.40; _fora = false; _deitado = true;
    amb('quarto');
    closeA(QM, 5.50, 7.13, 12, 9, 3.05, 2.9, 1.25);
    const ke = ease(t, 6.45, 6.9);
    P_('cana', ...QM, { e: 'angustia', look: -0.62 + 0.9 * ke, cabeca: -5 * (1 - ke), ergue: 0.35 * ke, ...ORA_B });
  } else if (t < 8.32) {
    // ——— 04 · "ela vê jesus passando e já": a RUA (câmera FIXA), palmeiras e a muralha ao longe; Jesus e um discípulo
    //      atravessam da ESQUERDA para a DIREITA (≥ 1/3 da largura: regras 10/38/51) — [119] plano curto (1,2 s): câmera mais perto (8,4 m) e passo mais rápido (0,88 m/s) ———
    _cena = '04 passando'; _foco = ['jesus', 'd1']; _alt = 0.25; _dirKey = 'segue';
    amb('cafar');
    const al = [RX - 0.60, 0.95, 0.05]; camAt(pos(al, 0, 8.4, 0.45), al, 35);   // [119] recentrada: d1 e Jesus a ≥ 5% das bordas no 1º e no último quadro (regra 156)
    const ta = t - 7.13, xj = RX - 0.75 + 0.88 * ta;   // [119] andam 1,05 m em 1,19 s (≥ 1/3 da largura com a câmera a 8,4 m), sem parar (o plano é curto)
    P_('jesus', xj, J[1], { e: 'serenoN', look: 0.35, ...passo(t, 10) });
    P_('d1', xj - 0.85, J[1] - 0.6, { e: 'serenoN', look: 0.35, ...passo(t, 10, 1.7) });
    _partida = { jesus: proj(xj, 1.0, J[1])[0] };   // [119] o d1 um passo atrás e mais ao fundo (0,85 m de lado, 0,6 m de fundo: o grupo cabe no quadro de 8,4 m)
  } else if (t < 9.80) {
    // ——— 05 · "vem gritando atrás dele:": a mesma rua (câmera FIXA): a CANANEIA vem ATRÁS deles, depressa, da esquerda para a direita (a mesma direção de tela: regra 104),
    //      a mão direita estendida para a frente; em "gritando" (8,56) chama com os olhos fixos e a boca aberta (regra 36: clamor, nunca sorriso) ———
    _cena = '05 atras'; _foco = ['cana']; _alt = 0.30; _dirKey = 'segue';
    amb('cafar');
    const al = [RX - 1.5, 1.0, 0.45]; camAt(pos(al, 0, 6.4, 0.35), al, 38);   // [revisão v111 · regra 68] a quina do telhado da casa fica FORA do quadro
    const q = clamp((t - 8.32) / 1.35), x = lerp(RX - 2.15, RX - 1.05, q);   // [119] 1,1 m em 1,35 s
    P_('cana', x, 0.45, { e: t < 8.56 ? 'choque' : fala(t, 8.56, 9.66, 'falaChoque', 'choque'), look: 0.5, ...(q < 1 ? { ...passo(t, 10), lean: 5 } : {}), ...reta(SOLTO_O, ALCANCA_E, ease(t, 8.4, 8.8)) });
    _partida = { cana: proj(x, 1.0, 0.45)[0] };
    _clamor = { k: 'cana', desde: 8.56 };
  } else if (t < 13.00) {
    // ——— 06 · "'senhor, filho de davi, tem compaixão de mim!'": a CANANEIA de perto, parada, gritando (olhos de choque, boca aberta); em "tem compaixão" (11,48)
    //      baixa a mão estendida e abre as DUAS mãos, palmas para cima, à altura do peito (súplica: regra 85) ———
    _cena = '06 compaixao'; _foco = ['cana']; _alt = 0.40;
    amb('cafarC');
    const P6 = [RX - 1.05, 0.45];
    closeA(P6, 9.80, 13.00, 6, 5, 3.45, 3.3, 1.2);
    const kb = ease(t, 11.15, 11.45), kr = ease(t, 11.45, 11.95);
    P_('cana', ...P6, { e: fala(t, 9.93, 12.84, 'falaChoque', 'choque'), look: 0.5, ...(kr > 0 ? ROGA(kr) : reta(ALCANCA_E, SOLTO_O, kb)) });
    _clamor = { k: 'cana', desde: 9.80 };
  } else if (t < 16.83) {
    // ——— 07 · "e ele, do nada… fica em silêncio, não responde nada.": Jesus de perto, sereno, de boca FECHADA, olhando para a frente (para o caminho): não responde ———
    _cena = '07 silencio'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 13.00, 16.83, -10, -8, 3.3, 3.15, 1.3, 34, -0.08);   // [revisão v111] câmera um pouco mais BAIXA: o topo das ameias ≥ 4% abaixo do topo da cabeça
    rua({ jesus: { e: 'serenoN', look: 0.35 }, d1: { e: 'perplexo', look: -0.55 }, d4: { e: 'perplexo', look: -0.55 } });
    _silencio = { k: 'jesus', a: 13.05, b: 16.75 };
  } else if (t < 19.77) {
    // ——— 08 · "os discípulos chegam nele meio sem paciência e mandam:": os DOIS DISCÍPULOS olham para trás (para ela, fora do quadro à esquerda), incomodados (sobrancelhas erguidas);
    //      em "chegam" (17,70) dão um passo para perto de Jesus (à direita) ———
    _cena = '08 incomodados'; _foco = ['d1', 'd4']; _alt = 0.25;
    amb('cafar');
    const al = [RX + 2.25, 1.0, -0.45]; camAt(pos(al, 0, 6.2, 0.3), al, 38);   // [revisão v111 · regra 78] só os dois, mais perto (o 09 é aberto e de outro ângulo)
    const qd = tt => clamp((tt - 17.75) / 0.8), q = qd(t), anda = q > 0 && q < 1, kv = ease(t, 17.7, 18.05);
    rua({ d1: { e: 'perplexo', look: lerp(-0.55, 0.45, kv), ...(anda ? passo(t, 7.2) : {}) }, d4: { e: 'perplexo', look: lerp(-0.55, 0.45, kv), ...(anda ? passo(t, 7.2, 1.3) : {}) }, jesus: { e: 'serenoN', look: 0.35 } },
      (k, tt) => k === 'jesus' ? J : [RUA[k][0] + 0.5 * (1 - qd(tt)), RUA[k][1]]);
    _grupo = { nome: 'os discípulos', ks: ['d1', 'd4'], n: 2 };
  } else if (t < 22.14) {
    // ——— 09 · "'despede ela, porque ela não para de gritar',": os três; o discípulo de azul FALA com Jesus, incomodado, e mostra com a palma ESQUERDA
    //      aberta (para cima) o caminho de trás, por onde ela vem; o outro concorda; Jesus escuta, sereno ———
    _cena = '09 manda embora'; _foco = ['jesus', 'd1', 'd4']; _alt = 0.25;
    amb('cafar');
    const al = [RX + 1.45, 1.0, -0.3]; camMove(t, 19.77, 22.14, pos(al, -16, 8.7, 0.35), pos(al, -14, 8.5, 0.35), al, al, 38);   // [revisão v111 · regra 78] outro ângulo (≥ 15° do plano 08): nada de jump cut
    const kp = ease(t, 19.95, 20.35) * (1 - ease(t, 21.45, 21.95));
    rua({ jesus: { e: 'serenoN', look: -0.45, cabeca: -3 }, d1: { e: fala(t, 19.88, 22.0, 'falaConfuso', 'confuso'), look: 0.45, ...reta(SOLTO_O, FALA_JE9, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }, d4: { e: 'perplexo', look: 0.45, aceno: 8 * pulso(t, 21.0, 0.5) } });
    _falam.push('d1'); _despacha = { k: 'd1', desde: 20.3, ate: 21.45 };
    _grupo = { nome: 'despede ela (os três)', ks: ['jesus', 'd1', 'd4'], n: 3 };
  } else if (t < 24.90) {
    // ——— 10 · "e o clima fica pesado. aí jesus solta:": Jesus e o discípulo de azul (o outro lado): o discípulo sério, Jesus olha para os discípulos e, em "solta" (24,36), abre a palma para eles ———
    _cena = '10 direto'; _foco = ['jesus', 'd1']; _alt = 0.30;
    amb('cafar');
    const al = [(J[0] + D1[0]) / 2, 1.05, (J[1] + D1[1]) / 2]; camMove(t, 22.14, 24.90, pos(al, 16, 6.3, 0.3), pos(al, 15, 6.15, 0.3), al, al, 38);   // [revisão v111 2] mais longe: Jesus inteiro no quadro (o d4 fica fora)
    rua({ jesus: { e: 'serenoN', look: 0.45, cabeca: 3, ...reta(SOLTO_O, FALA_JD, ease(t, 24.2, 24.6)), ...(t > 24.4 ? { concha: 'd' } : {}) }, d1: { e: 'confuso', look: -0.45 }, d4: { e: 'perplexo', look: -0.45 } });
  } else if (t < 27.82) {
    // ——— 11 · "'eu fui enviado só às ovelhas perdidas de israel'": Jesus de perto, calmo e firme, a palma esquerda aberta para os discípulos ———
    _cena = '11 ovelhas'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 24.90, 27.82, 9, 7, 3.25, 3.1, 1.3, 34, -0.08);   // [revisão v111] câmera um pouco mais BAIXA: o topo das ameias ≥ 4% abaixo do topo da cabeça
    rua({ jesus: { e: fC(25.03, 27.66), look: 0.45, cabeca: 3, ...FALA_JD } });
    _falam.push('jesus');
  } else if (t < 30.08) {
    // ——— 12 · "e mesmo assim ela vai, se ajoelha": câmera ALTA em 3/4 (≥ 35°: regras 1/57); ela chega até Jesus e, em "ajoelha" (29,53), SE AJOELHA diante dele (0,5 s de descida),
    //      as solas à mostra (regra 53); Jesus olha para ela ———
    _cena = '12 ajoelha'; _foco = ['cana', 'jesus']; _alt = 0.25;
    amb('cafar');
    const al = [(K[0] + J[0]) / 2 - 0.01, 0.68, (K[1] + J[1]) / 2]; camMove(t, 27.82, 30.08, pos(al, 25, 3.98, 3.68), pos(al, 23, 3.75, 3.45), al, al, 40);
    const ka = ease(t, 29.5, 30.0);   // [revisão v111 2] ela já está diante de Jesus (sem o passinho: o quadro é estreito para os dois)
    rua({ jesus: { e: 'serenoN', look: -0.55, cabeca: -4, ...reta(FALA_JD, SOLTO_O, ease(t, 28.0, 28.55)), ...(t < 28.2 ? { concha: 'd' } : {}) } });   // a palma do "ovelhas" desce devagar (nunca cai no corte: regra 192)
    P_('cana', ...K, { e: 'sad', look: 0.5, ...ajo(ka), ...JUNTA(ease(t, 29.72, 30.06)) });
    _ajoelha = { k: 'cana', a: 29.5, b: 30.0 };
  } else if (t < 32.78) {
    // ——— 13 · "e corta o ar: 'senhor, me ajuda.'": de joelhos, de perto (câmera alta), ela ERGUE o rosto para Jesus e pede, as mãos postas ———
    _cena = '13 me ajuda'; _foco = ['cana']; _alt = 0.40;
    amb('cafar');
    const al = [K[0], 0.75, K[1]]; camMove(t, 30.08, 32.78, pos(al, -36, 2.95, 2.35), pos(al, -33, 2.8, 2.25), al, al, 34);   // [revisão v111] 3/4 REAL (≥ 30°) e alta
    rua({ jesus: { e: 'serenoN', look: -0.55, cabeca: -4 } });
    const kr = ease(t, 31.5, 32.2);   // em "me ajuda" (31,82) as mãos postas ABREM em súplica: palmas para cima, cada uma do seu lado (regra 85)
    P_('cana', ...K, { e: fT(31.14, 32.54), look: 0.5, ergue: 0.6 * ease(t, 30.15, 30.55), ...ajo(1), ...ORA_ROGA(kr) });
    _falam.push('cana');
  } else if (t < 36.56) {
    // ——— 15 · "e ele: 'não é certo tirar o pão dos filhos e jogar pros cachorrinhos',": [119] o antigo 14 ("e ele responde…") sai (aqui é só "e ele:", 0,4 s); Jesus de perto, CALMO (nunca bravo), olhando para ela embaixo, a palma esquerda aberta ———
    _cena = '15 cachorrinhos'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 32.78, 36.56, -9, -7, 3.2, 3.05, 1.3, 34, -0.08);   // [revisão v111] câmera um pouco mais BAIXA: o topo das ameias ≥ 4% abaixo do topo da cabeça
    rua({ jesus: { e: fC(33.47, 36.43), look: -0.5, cabeca: -4, ...reta(SOLTO_O, FALA_JE, ease(t, 33.9, 34.3)), ...(t > 34.1 ? { concha: 'e' } : {}) } });
    _falam.push('jesus');
  } else if (t < 40.05) {
    // ——— 16 · "só que ela não recua e fala: 'é verdade…": de joelhos, de perto (câmera alta, o outro lado): o rosto erguido; as mãos abertas do "me ajuda" voltam a se juntar
    //      (o gesto do antigo 14) e, em "é verdade" (38,68), um sorriso humilde e confiante ———
    _cena = '16 firme'; _foco = ['cana']; _alt = 0.40;
    amb('cafar');
    const al = [K[0], 0.75, K[1]]; camMove(t, 36.56, 40.05, pos(al, 36, 2.9, 2.3), pos(al, 33, 2.75, 2.2), al, al, 34);   // [revisão v111] 3/4 REAL (≥ 30°) e alta, do outro lado
    rua({ jesus: { e: 'serenoN', look: -0.55, cabeca: -4 } });
    const kv = ease(t, 36.75, 37.45);   // [119] as mãos do "me ajuda" (o fim do 13) voltam devagar a se juntar (regra 81: o corte 13 → 15 → 16 não salta a pose)
    P_('cana', ...K, { e: t < 38.45 ? 'sad' : 'neutral', look: t < 38.45 ? 0.5 : 0.95, ergue: 0.6, ...ajo(1), ...ORA_ROGA(1 - kv) });   // [revisão v111 3] "sim, senhor": FIRME, os olhos em Jesus, sorriso pequeno, sobrancelhas neutras (nunca olhando as mãos)
    _falam.push('cana');
  } else if (t < 43.15) {
    // ——— 17 · "mas até os cachorrinhos comem as migalhas que caem da mesa.": a METÁFORA num INSERT, dentro da MOLDURA dourada (regra 59): a mesa da casa vista de baixo,
    //      as MIGALHAS caem da BORDA da mesa até o chão e o CACHORRINHO fofo (de perfil: regra 186) olha para a mesa e, em "comem" (41,28), baixa a cabeça e come do chão ———
    _cena = '17 migalhas'; _foco = []; _alt = 0; _fora = false; _insert = true;
    amb('lembraQ'); MOLDURA.visible = true; _metafora = true;
    const al = [MESA_Q.x - 0.12, 0.4, MESA_Q.z + 0.45]; camMove(t, 40.05, 43.15, pos(al, 0, 3.0, 0.22), pos(al, 0, 2.85, 0.2), al, al, 40);
    const boca = cachorrinho(t, 0, ease(t, 41.5, 41.8), 1 - ease(t, 41.15, 41.45), ease(t, 41.15, 41.6));   // só se mexe DEPOIS que a última migalha está no chão
    migalhasMesa(t, boca);
    _obj = ['cachorrinho', [CAO.G]]; _objMin = 0.10;
  } else if (t < 44.95) {
    // ——— 18 · "jesus olha e fecha:": a volta aos rostos (regra 59): os dois (câmera alta); em "olha" (43,73) Jesus VIRA a cabeça e os olhos para ela (regra 131);
    //      ela, de joelhos, espera com um sorriso humilde ———
    _cena = '18 olha'; _foco = ['cana', 'jesus']; _alt = 0.25;
    amb('cafar');
    const al = [(K[0] + J[0]) / 2 + 0.04, 0.68, (K[1] + J[1]) / 2]; camMove(t, 43.15, 44.95, pos(al, 25, 3.74, 3.47), pos(al, 23, 3.6, 3.35), al, al, 40);
    const ko = ease(t, 43.6, 44.0);
    rua({ jesus: { e: 'serenoN', look: lerp(0.3, -0.55, ko), cabeca: -5 * ko } });
    P_('cana', ...K, { e: 'ternura', look: 0.5, ergue: 0.6, ...ajo(1), ...ORA_B });
    _olhar = { k: 'jesus', lado: -1, a: 43.55, b: 44.05 };
  } else if (t < 48.10) {
    // ——— 19 · "'grande é a tua fé; seja feito como você quer',": Jesus de perto, sorrindo; em "tua" (45,76) a palma esquerda aberta, para cima, para ela ———
    _cena = '19 fe'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J, 44.95, 48.10, -7, -5, 3.15, 3.0, 1.3, 34, -0.08);   // [revisão v111] câmera um pouco mais BAIXA: o topo das ameias ≥ 4% abaixo do topo da cabeça
    rua({ jesus: { e: t < 45.05 ? 'serenoN' : fC(45.08, 47.90), look: -0.55, cabeca: -5, ...reta(SOLTO_O, FALA_JE, ease(t, 45.35, 45.75)), ...(t > 45.55 ? { concha: 'e' } : {}) } });
    _falam.push('jesus'); _fe = { k: 'jesus', desde: 45.8 };
  } else if (t < 50.60) {
    // ——— 20 · "e na mesma hora a filha dela fica curada.": o QUARTO, o catre de perto e do alto (sem a luz da lamparina: regra 87); um FEIXE de luz suave desce
    //      de fora do quadro e as contas de luz CHEGAM ao peito da menina em "hora" (48,72–49,0); o brilho cresce ATRÁS do peito, o suor some, ela abre os olhos e, em
    //      "curada" (49,98), SORRI (Deus só como luz; a cor do desenho nunca muda: regra 194) ———
    _cena = '20 cura'; _foco = []; _alt = 0; _fora = false; _insert = true; _deitado = true; MESA_G.visible = false;   // [revisão v111 · regra 68] a mesa da metáfora fica fora do quarto (a borda cortava a tábua)
    amb('quarto');
    const al = [CAMA_P.x, 0.67, CAMA_P.z - 0.57];
    camMove(t, 48.10, 50.60, pos(al, 0, 4.75, 4.05), pos(al, 0, 4.6, 3.9), al, al, 40);
    catre({ th: -1.47, p: { e: t < 49.1 ? 'sad' : t < 49.9 ? 'serenoN' : 'alegre', blink: false, look: 0.15, suorTesta: 1 - ease(t, 49.1, 49.5), ...SOLTO_O } }, L);
    _luzK = ease(t, 48.25, 48.6) * (1 - 0.55 * ease(t, 50.05, 50.55));
    _fioK = { k: ease(t, 48.55, 49.0), o: 1 - ease(t, 49.45, 49.75) };
    _cura = { desde: 49.0 }; _curada = { desde: 49.95 };
    _inteiros = [['catre', [CAMA2D.m]]];
  } else if (t < 53.20) {
    // ——— 21 · "e fica aquela sensação quieta de que insistir,": o QUARTO do alto, do outro lado: a filha curada sorri no catre e a mãe, de pé ao lado, as mãos postas, sorri para ela ———
    _cena = '21 silencio'; _foco = ['cana']; _alt = 0.25; _fora = false; _deitado = true; MESA_G.visible = false;   // [revisão v111 · regra 68] a mesa da metáfora fica fora do quarto (a borda cortava a tábua)
    amb('quartoA');
    const al = [TX + 0.45, 0.95, 0.1];
    camMove(t, 50.60, 53.20, pos(al, -4, 5.7, 3.75), pos(al, -4, 5.55, 3.65), al, al, 46);
    catre({ th: -1.47, p: { e: 'alegre', blink: false, look: 0.3, ...SOLTO_O } }, L);
    P_('cana', ...QM, { e: 'alegre', look: -0.62, cabeca: -5, ...ORA_B });
    _inteiros = [['catre', [CAMA2D.m]]];
  } else {
    // ——— 22 · "do jeito certo, muda tudo.": a porta de casa: a FILHA curada, de pé, e a mãe, sorrindo; a câmera se aproxima devagar ———
    _cena = '22 fronteira'; _foco = ['cana', 'filha']; _alt = 0.25;
    amb('cafarC');
    const al = [HX + 0.45, 0.78, -0.8];   // [revisão v111 · regra 68] a casa da cananeia sem janelas (nada de fatia de janela na borda)
    camMove(t, 53.20, DUR, pos(al, 0, 5.3, 0.4), pos(al, 0, 5.15, 0.4), al, al, 40);   // aproxima devagar, sem mostrar a beira do telhado (topo cinza: regra 172)
    ESC.filha = 0.72;
    const pisca = t < 54.0 ? {} : { blink: false };   // [revisão v111] nenhuma piscada depois da última palavra (a janela dela + folga)
    P_('filha', ...FIL, { e: 'alegre', look: 0.45, ...pisca });
    P_('cana', ...MAE, { e: 'alegre', look: -0.45, ...ORA_B, ...pisca });
  }
  // [110 · W11] a luz da cura e o fio, POSTOS depois do catre() do quadro (nunca com a posição de outro quadro: regra 198)
  if (_luzK !== null && CAMA2D.m.visible) luzCura(_luzK);
  if (_fioK && CAMA2D.m.visible && _fioK.o > 0.01) { const D = frente(peitoCama(), 0.05), A0 = altoNaTela(D, 0.12, 0.88);
    const Rr = camR(), M1 = A0.clone().lerp(D, 0.33).addScaledVector(Rr, 0.5), M2 = A0.clone().lerp(D, 0.7).addScaledVector(Rr, -0.22);
    contasCura(new THREE.CatmullRomCurve3(TESTE === 'filaReta' ? [A0, A0.clone().lerp(D, 0.5), D] : [A0, A0.clone().lerp(D, 0.14).addScaledVector(Rr, 0.3), M1, M2, D], false, 'centripetal'), t, _fioK.k, _fioK.o); }
  if (_cura && t >= _cura.desde - 0.05) brilhoCama(ease(t, 48.95, 49.45));
