  // [129] efeitos presos a cartões (a luz da glória, as moedas) são POSTOS DEPOIS do P_ do quadro (W11 / regra 198): nada usa a posição de outro quadro
  // [129] TODOS os planos põem os quatro pelo grp com a MESMA linha do tempo ONDE (p_pos): quem cai MEIO dentro do quadro em alguma amostra sai do plano inteiro (visiveisPlano)
  // [129 r2] Jesus fala SEMPRE com o rosto sério aprovado (olhos abertos do serenoN + boca falaN): o mesmo olho nos abertos e nos closes, nada de pálpebra caindo no corte
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const g4 = (p = {}) => grp(GRUPO, Object.fromEntries(Object.entries(p).map(([k, v]) => [k, { ...ando(k, t), ...v }])), {}, ONDEp);
  if (t < 2.55) {
    // ——— 01 · "jesus tá ali com os discípulos, tudo andando,": o ABERTO que SITUA: os quatro andam pela rua para a ESQUERDA (para Jerusalém, como em 124), Jesus na frente;
    //      a câmera acompanha DEVAGAR (bem mais devagar que eles: andam para a esquerda na tela, nunca "de costas": W1) ———
    _cena = '01 caminho'; _foco = ['jesus', 'pedro', 'd3']; _alt = 0.25;
    amb('cafar');
    const camL = tt => { const al = [RX + 4.98 - 0.75 * tt, 1.0, -0.1]; camAt(pos(al, 14, 8.3, 0.55), al, 42, false); };   // LINEAR, 0,75 m/s (eles: 0,85 m/s: andam para a esquerda NA TELA)
    camL(t); _camSpec = { a: 0, b: 2.55, f: camL };
    g4({ jesus: { e: 'serenoN', look: -0.45 }, pedro: { e: 'alegre', look: -0.4 }, d3: { e: 'alegre', look: -0.45 } });
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3'], n: 2 }; _anda = { ks: ['jesus', 'pedro', 'd3'], dir: -1 };
  } else if (t < 5.80) {
    // ——— 02 · "e do nada ele começa a falar bem na lata sobre o que vem pela frente.": Jesus e Pedro mais perto; a câmera FIXA; eles terminam a passada e PARAM
    //      (as pernas se juntam a ≥ 0,55 m/s); em "começa" (3,22) o rosto de Jesus fica SÉRIO e, parado, ele olha ADIANTE, para o caminho (a esquerda) ———
    _cena = '02 na lata'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('cafar');
    const camF = () => { const al = [RX + 2.15, 1.0, 0.1]; camAt(pos(al, 14, 6.4, 0.45), al, 40, false); }; camF(); _camSpec = { a: 2.55, b: 5.80, f: camF };   // FIXA (o _camSpec é dela)
    g4({ jesus: { e: 'serenoN', look: -0.45, ergue: 0.15 * ease(t, 4.6, 5.0) }, pedro: { e: t < 3.6 ? 'alegre' : 'serenoN', look: -0.45 },
      d3: { e: 'serenoN', look: -0.45 } });
    _anda = { ks: ['jesus', 'pedro', 'd3'], dir: -1 }; _serioJ = { k: 'jesus', a: 3.3, b: 5.8 };
  } else if (t < 8.40) {
    // ——— 03 · "ele solta: 'eu preciso ir pra jerusalém,": Jesus de lado no quadro, a câmera BAIXA atrás dele à direita: a MURALHA da cidade grande ao fundo, à esquerda;
    //      ele olha para ela (o horizonte), sério, e fala ———
    _cena = '03 jerusalem'; _foco = ['jesus']; _alt = 0.40;
    amb('cafar');
    const al = [J0[0] + 0.25, 1.45, J0[1] - 0.2]; camMove(t, 5.80, 8.40, pos(al, -32.5, 4.3, 0.45), pos(al, -30.5, 4.15, 0.45), al, al, 38);   // [revisão 2] 2,5° mais para a direita: a ponta da muralha (a cunha azul na borda direita em ~6,2 s) sai do quadro
    g4({ jesus: { e: fN(6.94, 8.27), look: -0.5, ergue: 0.15 + 0.1 * ease(t, 7.6, 8.0) } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 5.8, b: 8.4 };
  } else if (t < 10.20) {
    // ——— 04 · "vou sofrer na mão dos líderes,": Jesus de perto, de frente: o rosto SÉRIO (nada de imagem do sofrimento: só o rosto); a câmera chega devagar ———
    _cena = '04 sofrer'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J0, 8.40, 10.20, -4, -3, 3.3, 3.1, 1.3, 34, -0.08);
    g4({ jesus: { e: fN(8.55, 10.13), look: -0.5 + 0.2 * ease(t, 9.0, 9.5), ergue: 0.25 * (1 - ease(t, 8.5, 9.0)), queixo: 0.12 * ease(t, 9.0, 9.5) } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 8.4, b: 10.2 };
  } else if (t < 13.55) {
    // ——— 05 · "vão me matar… e no terceiro dia eu vou ressuscitar.": Jesus SÓ, mais perto e de outro lado (o 2-shot com Pedro fica para o 06: 05 → 06 com o
    //      mesmo par e o mesmo tamanho virava jump cut); sereno e sério em "matar" (nada de imagem de morte: só o rosto) e, em "ressuscitar" (12,61), ERGUE o rosto
    //      para o alto, calmo (a esperança no rosto) ———
    _cena = '05 ressuscitar'; _foco = ['jesus']; _alt = 0.40;
    amb('cafar');
    closeA(J0, 10.20, 13.55, 24, 20, 4.6, 4.4, 1.3, 34, 0.15);
    g4({ jesus: { e: fN(10.30, 13.35), look: lerp(-0.3, 0.1, ease(t, 10.5, 11.0)), queixo: 0.12 * (1 - ease(t, 12.5, 12.9)), ergue: 0.4 * ease(t, 12.55, 13.0) },
      pedro: { e: 'sad', look: -0.5, queixo: 0.15 }, d3: { look: -0.45 } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 10.2, b: 13.55 };
  } else if (t < 16.50) {
    // ——— 06 · "aí o pedro puxa ele de canto, todo aflito, e manda:": Pedro chega junto de Jesus, PEGA o braço dele (a mão no braço, o cotovelo dobrado: regra 197)
    //      e os dois dão uns passos PARA A FRENTE, longe do grupo — Pedro primeiro (puxa), Jesus 0,2 s depois; Pedro aflito; Jesus sereno, olhando adiante ———
    _cena = '06 puxa'; _foco = ['jesus', 'pedro']; _alt = 0.30;
    amb('cafar');
    const al = [(J0[0] + P1[0]) / 2 + 0.1, 1.05, 0.35]; camMove(t, 13.55, 16.50, pos(al, -6, 6.4, 0.45), pos(al, -4, 6.2, 0.45), al, al, 38);
    // a mão ESQUERDA de Pedro (a do lado de Jesus) vai ao BRAÇO de Jesus (o antebraço direito dele, logo abaixo do cotovelo), pelo ramo baixo; solta antes do corte
    const kb = ease(t, 14.05, 14.35) * (1 - ease(t, 15.85, 16.25));
    poe('jesus', ...ONDEp('jesus', t)); poe('pedro', ...ONDEp('pedro', t)); const braco = poseCartao('jesus', 428, 520), alvo = { ...SOLTO_O, ...maoNoB('pedro', -1, braco) };
    g4({ jesus: { e: 'serenoN', look: lerp(-0.1, -0.35, ease(t, 15.6, 16.0)) }, pedro: { e: t < 13.95 ? 'sad' : fT(15.94, 16.32), look: -0.5, ...(kb > 0 ? reta(SOLTO_O, alvo, kb) : {}) },
      d3: { look: -0.45 } });
    if (kb > 0) _toques = [['pedro', 'jesus']]; if (kb > 0.9) _maoBraco = { quem: 'pedro', sd: -1, outro: 'jesus', P: braco.clone() };
    _anda = { ks: ['jesus', 'pedro'], dir: 0 };
  } else if (t < 19.55) {
    // ——— 07 · "'deus me livre, senhor, isso não vai acontecer com você, não.'": PEDRO de perto, AFLITO (falaTriste: nunca medo nem pânico); nos dois "não" (18,26 e 19,33)
    //      um balançar de cabeça; e a PALMA do "não" à frente do peito (naoL de 124: regra 3, bem abaixo da barba), que SOBE na pausa antes de "isso não" (17,80–18,25)
    //      e fica até o corte (desce no 08, longe da fala: o mesmo braço dos dois lados do corte) ———
    _cena = '07 deus me livre'; _foco = ['pedro']; _alt = 0.40;
    amb('cafarC');
    closeA(P2, 16.50, 19.55, 16, 14, 3.2, 3.05, 1.3, 34, -0.06);
    g4({ jesus: { look: -0.35 }, d3: { look: -0.45 }, pedro: { e: fT(16.65, 19.43), look: -0.5, queixo: 0.1 * ease(t, 18.1, 18.4), nega: 5 * pulso(t, 18.3, 0.5) * Math.sin(t * 12) +  6 * pulso(t, 19.0, 0.6) * Math.sin(t * 12),
      ...naoL(ease(t, 17.80, 18.25)) } });
    _falam.push('pedro'); _naoOk = 'pedro'; _naoConta = { k: 'pedro', desde: 18.26, ate: 19.43 };
  } else if (t < 21.75) {
    // ——— 08 · "jesus vira pra ele na hora e corta:": os DOIS; Jesus olhava adiante (a esquerda) e, em "vira" (20,11), VIRA a cabeça e os olhos para Pedro (regra 131),
    //      FIRME (sério, sem raiva); Pedro aflito, de cabeça um pouco baixa ———
    _cena = '08 vira'; _foco = ['jesus', 'pedro']; _alt = 0.30;
    amb('cafar');
    const al = [(J1[0] + P2[0]) / 2, 1.05, (J1[1] + P2[1]) / 2]; camMove(t, 19.55, 21.75, pos(al, 8, 5.6, 0.45), pos(al, 6, 5.45, 0.45), al, al, 38);
    const kv = ease(t, 20.05, 20.5);
    g4({ jesus: { e: 'serenoN', look: lerp(-0.35, 0.55, kv), cabeca: 5 * kv, queixo: 0.12 * kv }, d3: { look: -0.45 },
      pedro: { e: 'sad', look: -0.5, queixo: 0.1, ...naoL(1 - ease(t, 19.62, 20.05)) } });   // [revisão 2] a palma do "não" de Pedro DESCE aqui (0,43 s), antes de "vira"
    _olhar = { k: 'jesus', lado: 1, a: 20.0, b: 20.55 }; _serioJ = { k: 'jesus', a: 19.6, b: 21.75 };
  } else if (t < 23.55) {
    // ——— 09 · "'pra trás de mim, satanás…": Jesus de perto, o rosto FIRME (sério, o queixo um pouco baixo; nada de raiva caricata e NENHUMA figura de diabo: só o rosto);
    //      [revisão 2] o gesto firme APROVADO: a PALMA do "não" à frente do peito (naoL de 124, regra 3) sobe em "pra trás" (21,80–22,22) e fica; desce no 10 ———
    _cena = '09 satanas'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J1, 21.75, 23.55, 24, 21, 3.1, 2.95, 1.3, 34, -0.08);
    g4({ jesus: { e: fN(21.87, 23.41), look: 0.55, cabeca: 5, queixo: 0.12 - 0.05 * ease(t, 21.80, 22.22), ...naoLJ(ease(t, 21.80, 22.22)) }, pedro: { e: 'sad', look: -0.5, queixo: 0.1 }, d3: { look: -0.45 } });
    _falam.push('jesus'); _naoOk = 'jesus'; _naoConta = { k: 'jesus', desde: 22.22, ate: 23.41 }; _serioJ = { k: 'jesus', a: 21.75, b: 23.55 };
  } else if (t < 27.65) {
    // ——— 10 · "você tá virando tropeço, porque tá pensando como gente, não como deus.": os DOIS, de outro ângulo; Pedro RECUA (uns passos para trás e para o lado,
    //      longe de Jesus) e BAIXA a cabeça; Jesus continua firme e sereno, falando para ele ———
    _cena = '10 tropeco'; _foco = ['jesus', 'pedro']; _alt = 0.30;
    amb('cafar');
    const al = [(J1[0] + P3[0]) / 2, 1.05, (J1[1] + P3[1]) / 2 + 0.1]; camMove(t, 23.55, 27.65, pos(al, 4, 6.0, 0.4), pos(al, 2, 5.85, 0.4), al, al, 38);
    const kq = ease(t, 23.8, 24.4);
    g4({ jesus: { e: fN(23.76, 27.45), look: 0.55, cabeca: 5, queixo: 0.07, ...naoLJ(1 - ease(t, 23.62, 24.05)) }, pedro: { e: 'sad', look: -0.45, queixo: 0.1 + 0.35 * kq }, d3: { look: -0.45 } });
    _falam.push('jesus'); _naoOk = 'jesus'; _serioJ = { k: 'jesus', a: 23.55, b: 27.65 }; _recua = { k: 'pedro', a: 23.70, b: 24.55 };
    _anda = { ks: ['pedro'], dir: 0 };
  } else if (t < 30.45) {
    // ——— 11 · "depois ele olha pra geral e fala tipo bem sério:": o grupo inteiro; Jesus, que olhava Pedro de cabeça baixa, em "olha" (28,40) ERGUE o rosto e
    //      VIRA para os outros (mais longe, à direita: regra 131); sério ———
    _cena = '11 geral'; _foco = ['jesus', 'pedro', 'd3']; _alt = 0.25;
    amb('cafar');
    const al = [P3[0] - 0.08, 1.0, -0.2]; camMove(t, 27.65, 30.45, pos(al, 4, 7.9, 0.5), pos(al, 3, 7.7, 0.5), al, al, 40);
    const ko = ease(t, 28.3, 28.75);
    g4({ jesus: { e: 'serenoN', look: lerp(0.25, 0.6, ko), cabeca: 5 * ko, queixo: 0.2 * (1 - ko), ergue: 0.15 * ko }, pedro: { e: 'sad', look: -0.45, queixo: 0.45 - 0.15 * ease(t, 29.2, 29.8) },
      d3: { e: 'serenoN', look: -0.45 } });
    _olhar = { k: 'jesus', lado: 1, a: 28.25, b: 28.8 }; _serioJ = { k: 'jesus', a: 27.65, b: 30.45 };
    _grupo = { nome: 'geral', ks: ['pedro', 'd3'], n: 2 };
  } else if (t < 32.95) {
    // ——— 12 · "'se quiser vir comigo, nega a si mesmo,": Jesus de perto (o outro lado); em "vir comigo" (31,26) a palma DIREITA para cima chama para si ("vem":
    //      o CHAMA de 087, palma para cima); em "nega" (32,18) a mão desce devagar, o rosto sério ———
    _cena = '12 vir comigo'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J1, 30.45, 32.95, -22, -19, 3.6, 3.45, 1.3, 34, -0.08);
    const kc = ease(t, 30.85, 31.25) * (1 - ease(t, 32.15, 32.47));   // [revisão 2] a descida em 0,32 s (era 0,55): a passagem pela altura do quadril cai de ~4 para ~2 quadros
    g4({ jesus: { e: fN(30.60, 32.85), look: 0.6, cabeca: 5, ...vemD(t, kc) }, pedro: { e: 'sad', look: -0.45, queixo: 0.3 }, d3: { look: -0.45 } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 30.45, b: 32.95 };
  } else if (t < 36.40) {
    // ——— 13 · "pega sua cruz e me segue.” e ele completa:": câmera FIXA; em "pega" (33,33) Jesus vira para o caminho e ANDA para a esquerda; em "segue" (34,49) Pedro
    //      vai ATRÁS dele, e d3 atrás dos dois, já fora do quadro (a "cruz" é o gesto de SEGUIR: nada de cruz, de suplício ou de violência); ele para e se vira para eles em "completa" (35,79) ———
    _cena = '13 segue'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('cafar');
    const camL = tt => { const a0 = (J1[0] + P3[0]) / 2, a1 = (J2[0] + P4[0]) / 2, u = clamp((tt - 33.45) / 2.35), f = u < 0.8 ? u / 0.9 : (0.8 + (u - 0.8) * (1 - (u - 0.8) / 0.4)) / 0.9, al = [a0 + (a1 - a0) * f, 1.0, -0.15]; camAt(pos(al, -6, 7.2, 0.55), al, 40, false); };
    //   [revisão 2] a câmera PARA junto com o último que anda (Pedro, 35,80; era 35,98, 0,5 s depois de Jesus parar): 0,52 m/s constante (eles ≥ 0,55) e freia nos últimos 0,47 s
    camL(t); _camSpec = { a: 32.95, b: 36.40, f: camL };
    const kl = ease(t, 33.25, 33.55), kr = ease(t, 35.55, 35.95);
    g4({ jesus: { e: 'serenoN', look: lerp(lerp(0.6, -0.5, kl), 0.55, kr) }, pedro: { e: 'sad', look: -0.45, queixo: 0.3 }, d3: { e: 'serenoN', look: -0.45 } });
    _anda = { ks: ['jesus', 'pedro', 'd3'], dir: -1 }; _segue = { lider: 'jesus', ks: ['pedro', 'd3'], desde: 35.2 };   // (d3 vem atrás FORA do quadro, à direita: entra de novo no 15)
  } else if (t < 39.25) {
    // ——— 14 · "'quem tentar salvar a própria vida vai perder;": Jesus parado (já virado para eles, à direita), de perto; a palma DIREITA para cima, para os discípulos ———
    _cena = '14 salvar'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J2, 36.40, 39.25, 12, 9, 3.45, 3.3, 1.3, 34, -0.08);
    const kp = ease(t, 36.95, 37.35) * (1 - ease(t, 38.65, 39.1));
    g4({ jesus: { e: fN(36.62, 38.97), look: 0.55, cabeca: 3, ...arco(SOLTO_O, FALA_JD, kp), concha: kp > 0.85 ? 'd' : null }, pedro: { e: 'sad', look: -0.5, queixo: 0.3 } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 36.4, b: 39.25 };
  } else if (t < 41.65) {
    // ——— 15 · "quem perder por minha causa vai achar,”": PEDRO e d3 escutam (Jesus fora do quadro, à esquerda); Pedro, de cabeça baixa desde o "pra trás", em "achar"
    //      (41,10) ERGUE o rosto para Jesus: entendeu ———
    _cena = '15 achar'; _foco = ['pedro', 'd3']; _alt = 0.30;
    amb('cafar');
    const al = [(P4[0] + D3b[0]) / 2, 1.05, (P4[1] + D3b[1]) / 2]; camMove(t, 39.25, 41.65, pos(al, 10, 5.5, 0.45), pos(al, 8, 5.35, 0.45), al, al, 38);
    const ke = ease(t, 40.95, 41.4);
    g4({ pedro: { e: t < 40.9 ? 'sad' : 'serenoN', look: -0.5, queixo: 0.3 * (1 - ke), ergue: 0.2 * ke }, d3: { e: 'serenoN', look: -0.5, aceno: 6 * pulso(t, 40.2, 0.6) } });
  } else if (t < 42.80) {
    // ——— 16 · "e ainda joga:": Jesus de perto (outro ângulo), em silêncio, sério: vai perguntar ———
    _cena = '16 joga'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J2, 41.65, 42.80, -16, -14, 3.3, 3.2, 1.3, 34, -0.08);
    g4({ jesus: { e: 'serenoN', look: 0.55, cabeca: 3, queixo: 0.1 } });
    _serioJ = { k: 'jesus', a: 41.65, b: 42.8 };
  } else if (t < 45.15) {
    // ——— 17 · "'que adianta ganhar o mundo e perder a alma?'": a IMAGEM, dentro da MOLDURA dourada (regra 59: quem conta → a imagem num tom distinto → a volta ao rosto):
    //      um MERCADOR com as MOEDAS na palma olha para elas SEM alegria (triste); em "perder" (44,24) a mão vira e as moedas ESCORREGAM e caem para fora do quadro
    //      (regra 119); ele baixa a mão vazia e o rosto se ergue, aliviado (neutro) ———
    _cena = '17 moedas'; _foco = ['merc']; _alt = 0.40;
    amb('lembraQ'); MOLDURA.visible = true; _metafora = true;
    closeA(MC9, 42.80, 45.15, -8, -6, 3.4, 3.25, 1.25, 34, -0.05);
    const kd = ease(t, T_LARGA + 0.05, T_LARGA + 0.55), solta = t >= T_LARGA;
    P_('merc', ...MC9, { e: t < 44.75 ? 'sad' : 'serenoN', look: t < 44.75 ? 0.3 : 0, queixo: 0.3 * (1 - ease(t, 44.6, 45.0)), ergue: 0.2 * ease(t, 44.7, 45.05),
      ...(solta ? { ...arco(MOEDAS_M, SOLTO_O, kd), concha: t < T_LARGA + 0.16 ? 'd' : null } : MOEDAS_M), ...(solta ? {} : { concha: 'd', moedas: 'd', moedasK: 1, segura: true }) });
    //   [revisão 2] a palma continua ABERTA (vazia) nos 0,16 s em que as moedas escorregam dela (depois, já descendo, fecha: aberta na altura do quadril lia "sei lá" e encostava na moldura) (a mão fechada virava uma "bola" atrás das moedas na troca)
    _moedas = { k: 'merc', t0: T_LARGA };
  } else if (t < 47.08) {
    // ——— 18 · "e fecha dizendo que o Filho do Homem": a VOLTA ao rosto de Jesus (regra 59), de perto, sereno; ergue o rosto para o horizonte ———
    _cena = '18 filho'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J2, 45.15, 47.08, 4, 2, 3.25, 3.1, 1.3, 34, -0.08);
    g4({ jesus: { e: fN(45.26, 47.05), look: lerp(0.55, -0.3, ease(t, 45.7, 46.2)), cabeca: 3 * (1 - ease(t, 45.7, 46.2)), ergue: 0.3 * ease(t, 46.0, 46.5) } });
    _falam.push('jesus');
  } else if (t < 51.35) {
    // ——— 19 · "vai voltar na glória do Pai com os anjos e retribuir cada um pelo que fez…": o grupo; em "glória" (47,76) a LUZ dourada do Pai desce ATRÁS de Jesus
    //      (a coluna larga de fora do quadro até a poça nos pés + o contraluz atrás dos ombros: Deus e a glória só como LUZ; nada de disco nem figura; os anjos não
    //      viram figura); em "retribuir cada um" (49,25) Jesus olha para os discípulos e, em "cada" (49,76), assente (a palma não: Pedro está perto e ela lia ombros/toque); a luz se recolhe antes do corte (regra 61) ———
    _cena = '19 gloria'; _foco = ['jesus', 'pedro', 'd3']; _alt = 0.25;
    amb('cafar');
    const al = [P4[0] - 0.12, 1.0, -0.05]; camMove(t, 47.08, 51.35, pos(al, -10, 7.9, 0.55), pos(al, -8, 7.7, 0.55), al, al, 40);
    g4({ jesus: { e: fN(47.24, 51.14), look: lerp(-0.3, 0.5, ease(t, 48.9, 49.3)), ergue: 0.3 * (1 - ease(t, 48.9, 49.3)), aceno: 5 * pulso(t, 49.75, 0.6) },
      pedro: { e: 'serenoN', look: -0.45, ergue: 0.25 * ease(t, 47.9, 48.4) }, d3: { e: 'serenoN', look: -0.45, ergue: 0.2 * ease(t, 48.0, 48.5) } });
    _falam.push('jesus');
    _luzPai = { k: 'jesus', o: ease(t, 47.7, 48.3) * (1 - ease(t, 50.25, 50.85)) };
    _grupo = { nome: 'cada um', ks: ['pedro', 'd3'], n: 2 };
  } else if (t < 54.20) {
    // ——— 20 · "e fica aquele silêncio pesado de quem entendeu": PEDRO de perto, quieto, a cabeça um pouco baixa; em "entendeu" (53,51) ergue o rosto e olha para Jesus
    //      (fora do quadro, à esquerda) e assente devagar ———
    _cena = '20 silencio'; _foco = ['pedro']; _alt = 0.40;
    amb('cafarW');
    closeA(P4, 51.35, 54.20, -10, -8, 3.3, 3.15, 1.3, 34, -0.06);
    const ke = ease(t, 53.4, 53.85);
    g4({ pedro: { e: 'serenoN', look: lerp(-0.2, -0.5, ke), queixo: 0.25 * (1 - ke), ergue: 0.1 * ke, aceno: 6 * pulso(t, 53.9, 0.6) } });
  } else {
    // ——— 21 · "que seguir ele não é só sobre vitória, é sobre entrega.": o caminho; em "seguir" (54,25) Jesus volta a ANDAR para a esquerda e Pedro vai ATRÁS dele (d3 atrás dos dois, fora do quadro), um
    //      a um; a câmera acompanha DEVAGAR (mais devagar que eles: andam para a esquerda na tela) até o fim ———
    _cena = '21 seguir'; _foco = ['jesus', 'pedro']; _alt = 0.25;   // (d3 vem atrás deles, fora do quadro: os três não cabiam com ≥ 25%)
    amb('cafarW');
    const FIM = DUR;
    const camL = tt => { const al = [(J2[0] + P4[0]) / 2 - 0.1 - 0.55 * Math.max(0, tt - 54.45), 1.0, 0.0]; camAt(pos(al, -3, 7.0, 0.4), al, 40, false); };   // LINEAR 0,55 m/s (eles: 0,55 → 0,6); [revisão 2] yaw −3 (era 6): a quina da casa não entra pela borda esquerda no fim
    camL(t); _camSpec = { a: 54.2, b: FIM, f: camL };
    g4(Object.fromEntries(['jesus', 'pedro', 'd3'].map(k => [k, { e: 'serenoN', look: -0.45 }])));
    _anda = { ks: ['jesus', 'pedro', 'd3'], dir: -1 }; _segue = { lider: 'jesus', ks: ['pedro', 'd3'], desde: 55.5 };
  }
  // [124 · W11] a LUZ DO PAI (coluna larga + poça + contraluz atrás dos ombros), POSTA depois do P_ do quadro (regra 198)
  if (_luzPai && cards[_luzPai.k].m.visible && _luzPai.o > 0.01) { const oL = _luzPai.o * (TESTE === 'luzFraca' ? 0.45 : 1);   // (o caso luzFraca: a mesma luz a 45%, no LIMITE da L1: a 100% halo/eixo/poça medem ~88/81/73; a 49% ainda davam 41–45 ≥ 40)
    colunaSobre(_luzPai.k, oL); contraluz(_luzPai.k, oL);
    const P = cards[_luzPai.k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3);   // a POÇA reforçada à frente dos pés
    glowT('p', P.x + d.x, 0.08, P.z + d.z, 1.5, 0.30 * oL, 0.35); }
  // [129] as MOEDAS largadas: nascem no lugar das desenhadas (a pilha na palma: u − 4 + 4i, v − 26 − 11i) e CAEM (gravidade), girando, para fora do quadro
  if (_moedas && t >= _moedas.t0 && cards[_moedas.k].m.visible) { const k = _moedas.k, Hm = MOEDAS_M, [hu, hv] = bracoPos(Hm, 1).mao;
    MOEDAS3.forEach((m, i) => { const a = Math.min(TESTE === 'moedaParada' ? 0.3 : 99, Math.max(0, t - _moedas.t0)),   // (todas caem desde o 1º quadro: esperar 0,05 s deixava a moeda parada no ar, Q1)   // (o caso moedaParada: a queda para aos 0,3 s, a moeda fica no ar)
      O = frente(poseCartao(k, hu - 4 + 4 * i, hv - 26 - 11 * i), 0.03), y = O.y - 4.9 * a * a;
      m.visible = y > 0.012; if (!m.visible) return; const R0 = camR(); m.position.set(O.x + R0.x * 0.12 * a * (i - 1), y, O.z + R0.z * 0.12 * a * (i - 1)); m.scale.setScalar(1.5);
      m.rotation.set(0.25 + 3.2 * a * (1 + 0.3 * i), 0.4 * i, 0.15 * i); m.updateMatrixWorld(); }); }
