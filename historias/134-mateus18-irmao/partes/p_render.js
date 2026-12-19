  // [134] efeitos presos a cartões (a luz do céu, o contraluz dos dois) são POSTOS DEPOIS do P_ do quadro (W11 / regra 198): nada usa a posição de outro quadro
  // [134] a cena real põe os quatro pelo grp com a MESMA linha do tempo ONDE (p_pos); o exemplo (moldura) pelo grp com ONDE_M: quem cai MEIO dentro do quadro em alguma
  //   amostra sai do plano inteiro (visiveisPlano)
  // [129 r2 → 134] Jesus fala SEMPRE com o rosto sério aprovado (olhos abertos do serenoN + boca falaN): o mesmo olho nos abertos e nos closes
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const g4 = (p = {}) => grp(GRUPO, Object.fromEntries(Object.entries(p).map(([k, v]) => [k, { ...ando(k, t), ...v }])), {}, ONDEp);
  const MPOS = { homem: HA0, a3: A3A, anc1: T1B, d5: T2B, anc2: COMUN.anc2, vend: COMUN.vend };
  const gM = (ks, p = {}) => grp(Object.fromEntries(ks.map(k => [k, MPOS[k]])), Object.fromEntries(ks.map(k => [k, { ...andoM(k, t), ...(p[k] || {}) }])), {}, ONDEm);
  const mold = () => { amb('lembraQ'); MOLDURA.visible = true; _metafora = true; };
  // a MÃO de quem toca no OMBRO DESENHADO do outro (O2): o alvo no ombro do lado de quem toca, a mão vai por RETA no ramo baixo (maoNoB), kb 0..1
  const ombroDe = (quem, sd, outro, kb) => { poe(quem, ...ONDEm(quem, t)); poe(outro, ...ONDEm(outro, t)); const lado = -sd, Pw = poseCartao(outro, ...OMBRO_ALVO(lado));
    const alvo = { ...SOLTO_O, ...maoNoB(quem, sd, Pw) }; return { pose: kb > 0 ? reta(SOLTO_O, alvo, kb) : {}, Pw }; };
  if (t < 2.60) {
    // ——— 01 · "jesus tá ali com os discípulos, vida seguindo,": o ABERTO que SITUA: os quatro parados na beira da estrada, conversando (Pedro e d4 sorriem); a câmera
    //      chega devagar ———
    _cena = '01 caminho'; _foco = ['d3', 'jesus', 'pedro', 'd4']; _alt = 0.20;
    amb('cafar');
    const al = [(D3_0[0] + D4_0[0]) / 2, 1.0, 0.05]; camMove(t, 0, 2.60, pos(al, 7, 10.8, 0.9), pos(al, 5, 10.5, 0.9), al, al, 40);
    g4({ jesus: { e: 'serenoN', look: 0.35 }, pedro: { e: 'serenoN', look: -0.45 }, d3: { e: 'serenoN', look: 0.45 }, d4: { e: 'serenoN', look: -0.45 } });
    _grupo = { nome: 'os discípulos', ks: ['d3', 'pedro', 'd4'], n: 3 };
  } else if (t < 7.32) {
    // ——— 02 · "e do nada ele puxa um papo bem direto sobre quando alguém te fere. ele chega e manda:": Jesus de perto, SÉRIO (direto, sem raiva); fala e, em "manda"
    //      (7,06), abre a palma DIREITA para cima, para os discípulos (à direita) ———
    _cena = '02 papo'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J0, 2.60, 7.32, -14, -9, 4.1, 3.6, 1.3, 34, -0.15);
    const kp = ease(t, 6.55, 7.0);
    g4({ jesus: { e: fN(3.45, 5.96), look: lerp(0.1, 0.5, ease(t, 3.0, 3.5)), cabeca: 3 * ease(t, 3.0, 3.5), ...arco(SOLTO_O, FALA_JD, kp), concha: kp > 0.85 ? 'd' : null } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 2.6, b: 7.32 };
  } else if (t < 9.22) {
    // ——— 03 · "“se teu irmão pecar contra você,": o EXEMPLO na moldura dourada (regra 59): o HOMEM (o ofendido) TRISTE, de cabeça baixa (nada de raiva); a3, o
    //      irmão que errou, mais longe, à direita, de rosto virado para o outro lado (nada do erro em si: só o afastamento) ———
    _cena = '03 pecar'; _foco = ['homem', 'a3']; _alt = 0.28; mold();
    const al = [(HA0[0] + A3A[0]) / 2 + 0.12, 0.95, 0.4]; camMove(t, 7.32, 9.22, pos(al, C03[0], C03[1], 0.4), pos(al, C03[0] + 2, C03[1] - 0.15, 0.4), al, al, 38);   // [revisão v135] MAIS PERTO e em 3/4 (o 04 é o aberto: o tamanho muda ≥ 15% no corte, regra 78; inclinar só a câmera era jump cut)
    gM(['homem', 'a3'], { homem: { e: 'sad', look: 0.3, queixo: 0.25 }, a3: { e: 'serenoN', look: 0.5, cabeca: 4 } });
  } else if (t < 11.18) {
    // ——— 04 · "vai lá e fala só vocês dois”;": câmera FIXA; o homem VAI até a3 (9,62–10,80) e para perto dele; em "vocês dois" (10,25) a3 VIRA o rosto para ele (regra 131) ———
    _cena = '04 vai la'; _foco = ['homem', 'a3']; _alt = 0.25; mold();
    const camF = () => { const al = [(HA0[0] + A3A[0]) / 2 + 0.1, 1.0, 0.45]; camAt(pos(al, -8, 9.4, 0.45), al, 38, false); }; camF(); _camSpec = { a: 9.22, b: 11.18, f: camF };
    const kv = ease(t, 10.12, 10.55);
    gM(['homem', 'a3'], { homem: { e: 'sad', look: 0.45, queixo: 0.2 * (1 - ease(t, 9.4, 9.8)) }, a3: { e: 'serenoN', look: lerp(0.5, -0.5, kv), cabeca: lerp(4, -4, kv) } });
    _anda = { ks: ['homem'], dir: 1 }; _olhar = { k: 'a3', lado: -1, a: 10.05, b: 10.6 };
  } else if (t < 15.08) {
    // ——— 05 · "e o clima é tipo, resolve no privado mesmo, porque se a pessoa ouve,": os DOIS, mais perto e de outro lado: o homem FALA (triste, a palma direita para
    //      cima, para a3); a3 escuta, de cabeça um pouco baixa e, em "ouve" (14,88), ASSENTE ———
    _cena = '05 privado'; _foco = ['homem', 'a3']; _alt = 0.30; mold();
    const al = [(HA1[0] + A3A[0]) / 2, 1.12, 0.35]; camMove(t, 11.18, 15.08, pos(al, -16, C05, 0.3), pos(al, -13, C05 - 0.2, 0.3), al, al, 36);   // [revisão v135] mais aberto: o 06 é o próximo, ≥ 15% maior
    const kp = ease(t, 11.55, 12.0) * (1 - ease(t, 13.95, 14.4));
    gM(['homem', 'a3'], { homem: { e: fT(11.42, 13.66), look: 0.5, ...arco(SOLTO_O, FALA_JD, kp), concha: kp > 0.85 ? 'd' : null },
      a3: { e: 'serenoN', look: -0.5, cabeca: -4, queixo: 0.12, aceno: 6 * pulso(t, 14.72, 0.6) } });
    _falam.push('homem');
  } else if (t < 16.92) {
    // ——— 06 · "“você ganhou teu irmão”.": mais perto: a3 põe a mão ESQUERDA no OMBRO do homem (o ombro DESENHADO, o cotovelo dobrado: O2, regras 154/188/197) e os
    //      dois SORRIEM (olhos abertos: a troca passa pelo rosto neutro, regra 72) ———
    _cena = '06 ganhou'; _foco = ['homem', 'a3']; _alt = 0.38; mold();
    const al = [(HA1[0] + A3A[0]) / 2, 0.95, 0.3]; camMove(t, 15.08, 16.92, pos(al, 3, C06, 0.25), pos(al, 1, C06 - 0.12, 0.25), al, al, 36);   // [revisão v135] MAIS PERTO (≥ +25% no corte 05 → 06, regra 78), o alvo no corpo: nada de parede vazia, os pés dentro da moldura
    const kb = ease(t, 15.22, 15.62), O = ombroDe('a3', -1, 'homem', kb);
    gM(['homem', 'a3'], { homem: { e: t < 15.5 ? 'sad' : t < 15.85 ? 'serenoN' : 'alegre', look: 0.5 }, a3: { e: t < 15.95 ? 'serenoN' : 'alegre', look: -0.5, cabeca: -4, ...O.pose } });
    if (kb > 0) _toques = [['a3', 'homem']]; if (kb >= 1) { _maoOmbro = { quem: 'a3', sd: -1, outro: 'homem', P: O.Pw.clone() }; _ombro = { quem: 'a3', sd: -1, outro: 'homem' }; }
  } else if (t < 18.71) {
    // ——— 07 · "aí ele completa: “se não te ouvir,": a VOLTA ao rosto de Jesus (regra 59), de perto, sério; em "não" (18,24) um balançar curto de cabeça ———
    _cena = '07 completa'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J0, 16.92, 18.71, 18, 15, 3.3, 3.2, 1.3, 34, -0.07);
    g4({ jesus: { e: fN(17.75, 18.91), look: 0.45, cabeca: 3, nega: 4 * pulso(t, 18.2, 0.45) * Math.sin(t * 12) } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 16.92, b: 18.71 };
  } else if (t < 23.86) {
    // ——— 08 · "pega mais uma ou duas pessoas”, tipo assim, pra ter testemunha e ninguém distorcer a conversa.": UM plano (sem corte com os mesmos: regra 78). As duas
    //      testemunhas (anc1, o velho, e d5) estão PARADAS à esquerda, longe; em "pega" (19,04) o homem vira para elas e as CHAMA (a mão esquerda, palma para cima); elas
    //      VÊM (19,50–20,65) e param ao lado dele, os três do MESMO lado; a câmera gira para 3/4 e a3 entra à direita: os três OLHAM para ele (nada de cerco); as
    //      testemunhas assentem; o homem fala com a3 (a palma para cima) [revisão v135: antes, as duas já estavam juntas no 1º quadro] ———
    //      (a3 fica FORA do quadro, à direita, onde estava em 03–06: quatro cartões a ≥ 25% não cabem na moldura 9:16; os três OLHAM e falam para lá, e o 10 é a3 olhando para eles)
    _cena = '08 testemunhas'; _foco = ['homem', 'anc1', 'd5']; _alt = 0.25; mold();
    camMove(t, 18.71, 23.86, pos(C8.a0, C8.p0[0], C8.p0[1], C8.p0[2]), pos(C8.a1, C8.p1[0], C8.p1[1], C8.p1[2]), C8.a0, C8.a1, 40);
    const kc = ease(t, 18.95, 19.3) * (1 - ease(t, 20.0, 20.35)), kh = ease(t, 21.4, 21.85) * (1 - ease(t, 23.1, 23.55)), vira = ease(t, 20.3, 20.8);
    gM(['homem', 'anc1', 'd5'], { homem: { e: t < 21.0 ? 'sad' : fT(21.5, 23.68), look: lerp(-0.5, 0.55, vira), cabeca: lerp(-4, 4, vira), ...(kc > 0 ? vemE(t, kc) : kh > 0 ? arco(SOLTO_O, FALA_JD, kh) : {}), concha: kc > 0.85 ? 'e' : kh > 0.85 ? 'd' : null },
      anc1: { e: 'serenoN', look: lerp(0.5, 0.55, vira), cabeca: 3 * vira, aceno: 5 * pulso(t, 21.0, 0.6) + 5 * pulso(t, 22.3, 0.6) }, d5: { e: 'serenoN', look: 0.55, cabeca: 3 * vira, aceno: 5 * pulso(t, 21.2, 0.6) + 5 * pulso(t, 22.85, 0.6) } });
    if (t > 19.4 && t < 20.75) _anda = { ks: ['anc1', 'd5'], dir: 1 }; if (t > 21.4) _falam.push('homem'); _testemunhas = { ks: ['anc1', 'd5'], alvo: 'a3', lado: 'homem', alvoP: A3B };
  } else if (t < 25.94) {
    // ——— 10 · "e se a pessoa ainda assim ignora,": a3 de perto: olhava para eles e, em "ignora" (25,52), VIRA o rosto para o outro lado (fecha-se; sem raiva) ———
    _cena = '10 ignora'; _foco = ['a3']; _alt = 0.40; mold();
    closeA(A3B, 23.86, 25.94, -14, -11, 3.4, 3.25, 1.3, 34, -0.05);
    const kv = ease(t, 25.15, 25.6);
    gM(['a3'], { a3: { e: 'serenoN', look: lerp(-0.45, 0.6, kv), cabeca: lerp(-5, 9, kv), queixo: 0.1 + 0.12 * kv } });   // [revisão v135] o virar do rosto MAIOR (era quase estático)
    _olhar = { k: 'a3', lado: 1, a: 25.1, b: 25.65 };
  } else if (t < 27.98) {
    // ——— 11 · "jesus: “fala pra igreja”;": Jesus de perto (o outro lado), sério; em "igreja" (27,28) a palma ESQUERDA para cima, para o lado (a comunidade) ———
    _cena = '11 igreja'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J0, 25.94, 27.98, -20, -17, 3.4, 3.3, 1.3, 34, -0.07);
    const kp = ease(t, 26.85, 27.3);
    g4({ jesus: { e: fN(26.83, 27.76), look: -0.45, cabeca: -3, ...arco(SOLTO_O, FALA_JE, kp), concha: kp > 0.85 ? 'e' : null } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 25.94, b: 27.98 };
  } else if (t < 29.55) {
    // ——— 12 · "e se nem a comunidade inteira": a COMUNIDADE, MAIOR (cinco: a escalada 1 → 3 → igreja, regra 113): três na frente (os nomeados: anc1, d5 e o homem) e
    //      dois atrás, nos vãos, vistos do ALTO (as cabeças de trás acima das da frente: nunca fileira de foto); todos olham, tristes, para a direita, onde a3 está ———
    _cena = '12 comunidade'; _foco = [...COMUN_F]; _alt = 0.20; mold();
    const al = [C12.a[0], 1.0, C12.a[1]]; camMove(t, 27.98, 29.55, pos(al, C12.p0[0], C12.p0[1], C12.p0[2]), pos(al, C12.p1[0], C12.p1[1], C12.p1[2]), al, al, 40);
    const olhaA3 = Object.fromEntries(Object.keys(COMUN).map(k => [k, { e: 'sad', look: 0.5 }]));
    gM(Object.keys(COMUN), olhaA3);
    _grupo = { nome: 'a comunidade inteira', ks: COMUN_F, n: 3 };   // (os dois de trás são a MULTIDÃO, figuração parcialmente encoberta, como as fileiras de fundo de 099/105)
  } else if (t < 30.97) {
    // ——— 12b · "consegue trazer de volta,": o CONVITE na tela: o homem (a ponta da comunidade) e a3, os dois no quadro; o homem o CHAMA de volta (a palma para cima,
    //      balançando para si); a3 olha, triste, e não vem [revisão v135: antes, o chamado acontecia com a3 fora do quadro] ———
    _cena = '12b convite'; _foco = ['homem', 'a3']; _alt = 0.28; mold();
    const al = [(COMUN.homem[0] + A3C[0]) / 2, 1.0, (COMUN.homem[1] + A3C[1]) / 2]; camMove(t, 29.55, 30.97, pos(al, C12B[0], C12B[1], 0.4), pos(al, C12B[0] - 2, C12B[1], 0.4), al, al, 38);
    const kv = ease(t, 29.75, 30.15) * (1 - ease(t, 30.5, 30.9));
    gM(['homem', 'a3'], { homem: { e: 'sad', look: 0.5, ...vemD(t, kv) }, a3: { e: 'sad', look: -0.45, cabeca: -3, queixo: 0.2 } });
  } else if (t < 33.12) {
    // ——— 13 · "“considera como gentio e publicano”,": câmera FIXA: a3 SE AFASTA sozinho para a direita (de lado, cabeça baixa: ninguém o empurra, ninguém o toca, ninguém
    //      anda atrás dele); quem fica olha para ele, triste (nada de desprezo) ———
    _cena = '13 afasta'; _foco = ['a3']; _alt = 0.25; mold();
    const camF = () => { const al = [(A3C[0] + A3D[0]) / 2, 1.0, (A3C[1] + A3D[1]) / 2]; camAt(pos(al, TESTE === 'arestaTorre' ? ARESTA_YAW : C13, 8.5, 0.6), al, 40, false); }; camF(); _camSpec = { a: 30.97, b: 33.12, f: camF };
    const olhaA3 = Object.fromEntries(Object.keys(COMUN).map(k => [k, { e: 'sad', look: 0.55 }]));
    gM(['a3', ...Object.keys(COMUN)], { ...olhaA3, a3: { e: 'sad', look: 0.4, cabeca: 3, queixo: 0.25 } });
    _anda = { ks: ['a3'], dir: 1 }; _afasta = { k: 'a3', desde: T_SAI[0], ks: Object.keys(COMUN) };
    if (cards.a3.m.visible) { const P = cards.a3.m.position; _partida = { a3: proj(P.x, 1.0, P.z)[0] }; }
  } else if (t < 34.70) {
    // ——— 14 · "alguém de fora mesmo.": a3 sozinho, longe: para e OLHA para trás, para onde a comunidade ficou (fora do quadro, à esquerda), triste ———
    _cena = '14 de fora'; _foco = ['a3']; _alt = 0.40; mold();
    closeA(A3D, 33.12, 34.70, -14, -11, 3.6, 3.45, 1.3, 34, -0.05);
    const kv = ease(t, 33.35, 33.8);
    gM(['a3'], { a3: { e: 'sad', look: lerp(0.4, -0.55, kv), cabeca: lerp(3, -4, kv), queixo: 0.25 - 0.1 * kv } });
    _olhar = { k: 'a3', lado: -1, a: 33.3, b: 33.85 }; _afasta = { k: 'a3', desde: 0, ks: [] };
  } else if (t < 37.00) {
    // ——— 15 · "ele ainda solta, bem sério:": de volta à estrada: Jesus entre d3 e Pedro, SÉRIO; eles o olham ———
    _cena = '15 serio'; _foco = ['d3', 'jesus', 'pedro']; _alt = 0.25;
    amb('cafar');
    const al = [J0[0] + 0.05, 1.0, 0.1]; camMove(t, 34.70, 37.00, pos(al, -10, 9.4, 0.45), pos(al, -8, 9.2, 0.45), al, al, 38);
    g4({ jesus: { e: fN(35.14, 35.97), look: 0.2, queixo: 0.08 }, pedro: { e: 'serenoN', look: -0.45 }, d3: { e: 'serenoN', look: 0.45 } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 34.7, b: 37.0 };
  } else if (t < 39.88) {
    // ——— 16 · "“o que vocês ligarem na terra vai ser ligado no céu,": Jesus INTEIRO (o chão e o céu no quadro), sério: em "ligarem na terra" o braço direito APONTA
    //      PARA BAIXO e ele olha o chão; em "ligado no céu" o braço sobe na DIAGONAL, para fora (longe da cabeça), ele ergue o rosto e a LUZ do céu chega (a coluna larga
    //      de fora do quadro até a poça nos pés + o contraluz: Deus só como luz, em fade INTEIRA, nunca disco) ———
    _cena = '16 ligar'; _foco = ['jesus']; _alt = 0.30;
    amb('cafar');
    const al = [J0[0], 0.98, J0[1]]; camMove(t, 37.00, 39.88, pos(al, 12, 5.5, 0.6), pos(al, 10, 5.3, 0.6), al, al, 38);
    const kd = ease(t, 37.62, 38.07) * (1 - ease(t, 38.95, 39.4)), ku = ease(t, 38.95, 39.4);
    g4({ jesus: { e: fN(37.2, 39.78), look: 0.2, queixo: 0.4 * kd, ergue: 0.35 * ku, ...apontaJ(t, [[37.62, 38.07, SOLTO_O, AP_CHAO], [38.95, 39.4, AP_CHAO, AP_CEU]]) } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 37.0, b: 39.88 };
    _luzPai = { k: 'jesus', o: ease(t, 39.3, 39.8) }; _aponta134 = { k: 'jesus', baixo: [[38.07, 38.95]], cima: [[39.4, 39.88]] };
  } else if (t < 42.72) {
    // ——— 17 · "e o que desligarem na terra, desligado no céu”,": ABERTO, Jesus entre d3 e Pedro (os dois FORA do cone da luz: regra 80); a luz continua; o braço
    //      desce para "terra" e volta ao céu em "desligado no céu"; a luz se recolhe INTEIRA antes do corte ———
    _cena = '17 desligar'; _foco = ['d3', 'jesus', 'pedro']; _alt = 0.25;
    amb('cafar');
    const al = [J0[0] + 0.05, 1.1, 0.0]; camMove(t, 39.88, 42.72, pos(al, -16, 8.8, 0.5), pos(al, -14, 8.6, 0.5), al, al, 40);
    g4({ jesus: { e: fN(40.03, 42.54), look: 0.2, queixo: 0.4 * ease(t, 40.4, 40.85) * (1 - ease(t, 41.65, 42.1)), ergue: 0.35 * (1 - ease(t, 40.4, 40.85)) + 0.35 * ease(t, 41.65, 42.1),
      ...apontaJ(t, [[39.0, 39.01, AP_CEU, AP_CEU], [40.4, 40.85, AP_CEU, AP_CHAO], [41.65, 42.1, AP_CHAO, AP_CEU]]) },
      pedro: { e: 'serenoN', look: -0.45, ergue: 0.2 * ease(t, 41.9, 42.3) }, d3: { e: 'serenoN', look: 0.45, ergue: 0.2 * ease(t, 41.95, 42.35) } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 39.88, b: 42.72 };
    _luzPai = { k: 'jesus', o: 1 - ease(t, 40.4, 40.85) };   // [revisão v135] a luz se recolhe INTEIRA quando ele aponta para a TERRA (não fica sobre ele no gesto para baixo) _aponta134 = { k: 'jesus', cima: [[39.88, 40.4], [42.1, 42.72]], baixo: [[40.85, 41.65]] };
  } else if (t < 44.85) {
    // ——— 18 · "como quem diz que isso tem peso real.": PEDRO de perto, sério, olhando para Jesus (fora do quadro, à esquerda); em "real" (44,68) assente devagar ———
    _cena = '18 peso'; _foco = ['pedro']; _alt = 0.40;
    amb('cafarC');
    closeA(P0, 42.72, 44.85, 14, 11, 3.3, 3.15, 1.3, 34, -0.06);
    g4({ pedro: { e: 'serenoN', look: -0.5, queixo: 0.08, aceno: 6 * pulso(t, 44.15, 0.6) } });
  } else if (t < 47.02) {
    // ——— 19 · "e fecha com um segredo poderoso:": Jesus de perto (outro lado), sereno; inclina um pouco a cabeça para eles ———
    _cena = '19 segredo'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(J0, 44.85, 47.02, 4, 2, 3.1, 2.95, 1.3, 34, -0.07);
    g4({ jesus: { e: fN(45.14, 46.79), look: 0.45, cabeca: 4 * ease(t, 45.5, 46.0) } });
    _falam.push('jesus');
  } else if (t < 50.06) {
    // ——— 20 · "“se dois concordarem e pedirem, meu pai faz;": PEDRO e d4 lado a lado. Em "concordarem" (47,40) VIRAM o rosto um para o outro (olhar e cabeça) e
    //      ASSENTEM duas vezes; em "pedirem" (48,27) juntam as MÃOS no peito (ORA aprovada, abaixo da barba: v 505) e ERGUEM o rosto de verdade (os traços sobem e os
    //      olhos vão ao alto: 'calmo' aceita o olhar forte); em "pai faz" (49,11) a luz suave chega ATRÁS dos dois (Deus só como luz) [revisão v135: antes, braços caídos] ———
    _cena = '20 pedirem'; _foco = ['pedro', 'd4']; _alt = 0.30;
    amb('cafar');
    const al = [(P0[0] + D4_0[0]) / 2, 1.05, 0.12]; camMove(t, 47.02, 50.06, pos(al, 6, 6.0, 0.4), pos(al, 3, 5.7, 0.4), al, al, 38);
    const kl = ease(t, 47.25, 47.6) * (1 - ease(t, 48.1, 48.45)), ko = ease(t, 48.2, 48.65), ku = ease(t, 48.35, 48.8);
    const dois = (sd, t1) => ({ e: 'serenoN', look: 0.6 * sd * kl, cabeca: 7 * sd * kl, aceno: 9 * pulso(t, t1, 0.4) + 9 * pulso(t, t1 + 0.38, 0.4), ergue: ERGUE_PEDE * ku, cima: 0,   // [revisão v135 r2] olhar para o alto = a CABEÇA erguida (ergue), pupilas no centro (cima 0: nada de olho revirado, regra 71); olhos serenos o plano inteiro (sem troca por limiar, regras 2/72)
      ...(ko > 0 ? arco(SOLTO_O, ORA_B, ko) : {}) });
    g4({ pedro: dois(1, 47.62), d4: dois(-1, 47.68) });
    _luzDois = { ks: ['pedro', 'd4'], o: ease(t, 49.05, 49.55) };
  } else if (t < 52.90) {
    // ——— 21 · "porque onde tiverem dois ou três reunidos no meu nome,": ABERTO, em 3/4 e um pouco ALTO: Pedro solta as mãos e dá um passo para DENTRO (50,85); Jesus
    //      ANDA para a frente, para o MEIO deles (51,20–52,80): d3 e Pedro ficam atrás dele, um de cada lado (o arco aberto para a câmera; d4 mais atrás, à direita) ———
    _cena = '21 reunidos'; _foco = ['d3', 'jesus', 'pedro', 'd4']; _alt = 0.20;
    amb('cafar');
    const al = [(D3_0[0] + D4_0[0]) / 2 - 0.12, 1.0, 0.4]; camMove(t, 50.06, 52.90, pos(al, RN_C0[0], RN_C0[1], RN_C0[2]), pos(al, RN_C1[0], RN_C1[1], RN_C1[2]), al, al, 40);
    const olhaJ = k => clamp((ONDEp('jesus', t)[0] - ONDEp(k, t)[0]) * 0.5, -0.55, 0.55), kr = ease(t, 50.25, 50.7);
    g4({ jesus: { e: 'serenoN', look: 0.1 }, pedro: { e: 'serenoN', look: olhaJ('pedro') * kr, cima: 0, ergue: ERGUE_PEDE * (1 - kr), ...(kr < 1 ? arco(ORA_B, SOLTO_O, kr) : {}) },
      d3: { e: 'serenoN', look: olhaJ('d3') }, d4: { e: 'serenoN', look: olhaJ('d4') * kr, cima: 0, ergue: ERGUE_PEDE * (1 - kr), ...(kr < 1 ? arco(ORA_B, SOLTO_O, kr) : {}) } });
    // (Jesus anda em PROFUNDIDADE, para a câmera: fora da W2, que mede o passo de LADO)
    _grupo = { nome: 'dois ou três reunidos', ks: ['d3', 'pedro', 'd4'], n: 3 };
  } else {
    // ——— 22 · "eu tô no meio”," + o SILÊNCIO do fim: JESUS no CENTRO, de perto (≥ 40% da altura), d3 e Pedro ATRÁS dele, um de cada lado (o meio da roda); ele olha
    //      para cada um; depois, em silêncio, os três sorriem devagar; a câmera chega mais perto até o fim ———
    _cena = '22 meio'; _foco = ['d3', 'jesus', 'pedro']; _alt = 0.25;   // (d3 e Pedro, atrás, ~28%; JESUS ≥ 40%: a M3 mede)
    amb('cafar');
    const al = [JR[0], 1.05, JR[1] - 0.45]; camMove(t, 52.90, DUR, pos(al, RN_C2[0], RN_C2[1], RN_C2[2]), pos(al, RN_C3[0], RN_C3[1], RN_C3[2]), al, al, RN_FOV);
    const olhaJ = k => clamp((JR[0] - ONDEp(k, t)[0]) * 0.5, -0.55, 0.55);
    g4({ jesus: { e: t < 55.6 ? fN(52.9, 53.82) : 'alegre', look: t < 54.6 ? lerp(-0.45, 0.45, ease(t, 53.0, 53.55)) : lerp(0.45, 0, ease(t, 54.6, 55.1)) },
      pedro: { e: t < 55.2 ? 'serenoN' : 'neutral', look: olhaJ('pedro') }, d3: { e: t < 55.4 ? 'serenoN' : 'neutral', look: olhaJ('d3') } });   // [revisão v135 r2] no silêncio, sorriso de BOCA FECHADA (o 'alegre' abria a boca: lia como riso)
    if (t < 53.82) _falam.push('jesus');
    _meioJ = { k: 'jesus', ks: ['d3', 'pedro'], desde: 0 };
  }
  // [124 · W11] a LUZ DO CÉU sobre Jesus (coluna larga + poça + contraluz atrás dos ombros), POSTA depois do P_ do quadro (regra 198)
  if (_luzPai && cards[_luzPai.k].m.visible && _luzPai.o > 0.01) { const oL = _luzPai.o * (TESTE === 'luzFraca' ? 0.45 : 1);
    colunaSobre(_luzPai.k, oL); if (TESTE === 'bordaLuz') contraluz(_luzPai.k, oL * BORDA_TESTE); else contraluzAlto(_luzPai.k, oL);   // [134 · revisão v135] (E4) o contraluz da base acabava numa LINHA nos pés
    const P = cards[_luzPai.k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3);
    glowT('p', P.x + d.x, POCA_Y, P.z + d.z, 1.5, 0.30 * oL, 0.35); }   // (a poça com a BASE no chão: o centro em 0,08 a enterrava pela metade e o chão a cortava)
  // [134] a luz suave atrás dos DOIS que pedem (20) (LUZ2_LIM: o caso luzDoisLimite, a luz enfraquecida até o halo dar ~39 de ganho: o LIMITE da L3 é 40)
  // [134] a luz suave atrás dos DOIS que pedem (20): o contraluz de cada um (atrás do cartão: nunca pintado nele, regras 13/194)
  if (_luzDois && _luzDois.o > 0.01) for (const k of _luzDois.ks) if (cards[k].m.visible) { const oD = _luzDois.o * (TESTE === 'luzDoisFraca' ? 0.45 : TESTE === 'luzDoisLimite' ? LUZ2_LIM : 1) * 1.3;
    // (o contraluz da base, centrado na cintura e alto 3,0·s, passava do chão: o chão o cortava numa LINHA RETA na altura dos pés.
    //  Aqui, o mesmo brilho subido para o peito e mais curto, que se apaga antes do chão)
    contraluzAlto(k, oD); }
