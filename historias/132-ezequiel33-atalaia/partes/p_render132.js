  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122/127] o estado do quadro (nada vem do quadro anterior: regra 198); as peças do salão de 122 nunca aparecem nesta história
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = false; ESTACA.visible = false; ESTACA_W.visible = false; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  // [132] o estado próprio do quadro
  _contra132 = null; _quieto132 = null; _aviso132 = null; _olhaMaos132 = null; _torre132 = null; _vira132 = null;
  amb('rua');
  const luzVe = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // a luz do Senhor À VISTA (a AUDIT L1 mede o ganho dela no pixel: ≥ 40, regra 42)
  const fT2 = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fCf = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const PV = (k, p) => P_(k, ...POVO[k], p), PK = ['cort1', 'pv1', 'pv3'];
  const EZT = p => { P_('ezequiel', EZ_T[0], EZ_T[1], p, TORRE_Y); _torre132 = 'ezequiel'; };   // Ezequiel NO ALTO da torre (o pé no patamar, a 6,0 m)
  const AT = TORRE_Y + 1.3;                                       // a altura do alvo de câmera do rosto/peito dele lá em cima
  // o ÍMPIO andando pela estrada (sempre para a DIREITA da tela: DIR.impio); x0 → x1 de ta a ta + d (passo de 0,6–0,7 m/s: regra 10)
  const impioAnda = (x0, x1, ta, d, p = {}) => { const q = clamp((t - ta) / d), x = lerp(x0, x1, q); P_('impio', x, IMP_Z, { e: 'abatido', look: 0.35, queixo: 0.12, ...(q > 0 && q < 1 ? passo(t, 6.0) : {}), ...p }); return x; };
  if (t < CORTES132[1]) {
    // ——— 01 · "o ezequiel tá lá, vivendo a missão dele,": a RUA de Jerusalém; Ezequiel FALA a dois do povo (cort1 e pv1, à direita dele), a palma PARA CIMA estendida
    //      para eles (regras 58/75), sereno; eles escutam olhando para ele. Câmera um pouco alta, pela esquerda ———
    _cena = '01 missao'; _foco = ['ezequiel', 'cort1', 'pv1']; _alt = 0.25;
    const E01 = [EP2[0] - 0.25, EP2[1]], al = [(E01[0] + POVO.pv1[0]) / 2 - 0.1, 1.0, 0.1]; camMove(t, 0, CORTES132[1], pos(al, -14, 8.5, 1.0), pos(al, -12, 8.3, 1.0), al, al, 38);
    P_('ezequiel', ...E01, { e: fala(t, 0.1, 2.06, 'falaN', 'serenoN'), look: 0.5, ...FALA_D });   // [revisão v133] fala NEUTRA de olhos abertos (o 'calmo' de pálpebra a meio olho lia convencido)   // um passo mais longe de cort1 que no 06 (a palma estendida não encosta nele)
    _falam.push('ezequiel');
    PV('cort1', { e: 'serenoN', look: -0.5 }); PV('pv1', { e: 'serenoN', look: -0.5 });
  } else if (t < CORTES132[2]) {
    // ——— 02 · "e do nada a palavra do senhor chega bem direta nele.": Ezequiel de meio corpo (o povo fora do quadro, à direita); em "palavra" (2,84) a LUZ do Senhor
    //      acende INTEIRA, em fade, ATRÁS dele (o feixe aprovado de 127: de fora do quadro, mais largo que os ombros, nunca disco); a mão da fala desce, ele PARA e, em
    //      "chega" (3,81), ergue o rosto devagar (pupilas no centro: regra 71) ———
    _cena = '02 palavra'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EP2[0], 1.15, EP2[1]]; camMove(t, CORTES132[1], CORTES132[2], pos(al, -4, 5.6, 0.25), pos(al, -7, 5.3, 0.25), al, al, 38);
    const kd = ease(t, 2.3, 2.75), ku = ease(t, 3.7, 4.3);
    P_('ezequiel', ...EP2, { e: t < 2.95 ? 'serenoN' : 'perplexo', look: lerp(0.5, 0, ease(t, 2.9, 3.3)), ergue: 0.28 * ku, ...angCaminho(FALA_D, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'd' } : {}) });
    if (t >= 2.84) { feixeDesce('ezequiel', FEIXE_O * ease(t, 2.84, 3.6), 1, 1.15); _luzPara = 'ezequiel'; luzVe(3.6, 99); }
  } else if (t < CORTES132[3]) {
    // ——— 03 · "e é tipo: 'seguinte,": a TORRE DO ATALAIA (a cidade de muralha de 085, a estrada diante dela): Ezequiel de pé NO ALTO da torre da direita, entre as
    //      ameias, a luz do Senhor atrás dele; a câmera, na estrada, sobe devagar (plano geral: só situa) ———
    _cena = '03 torre'; _foco = ['ezequiel']; _alt = 0.08;
    const al = [TORRE[0] + 0.6, 4.6, TORRE[1]]; camMove(t, CORTES132[2], CORTES132[3], pos(al, -12, 17.5, -2.4), pos(al, -10, 16.6, -1.6), al, [TORRE[0] + 0.6, 5.0, TORRE[1]], 40);
    EZT({ e: 'perplexo', look: -0.2, ergue: 0.28 });
    feixeDesce('ezequiel', FEIXE_O, 1, 1.15); _luzPara = 'ezequiel'; luzVe(CORTES132[2], 99);
  } else if (t < CORTES132[4]) {
    // ——— 04 · "eu te coloquei como atalaia sobre israel;": Ezequiel no alto da torre, de perto (≥ 40% em "atalaia", 7,65), as ameias aos pés e o céu atrás; em
    //      "coloquei" (6,99) baixa o rosto para a cidade e, em "atalaia", OLHA AO LONGE para a esquerda (a estrada), a cabeça e as pupilas juntas (regra 131) ———
    _cena = '04 atalaia'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_T, CORTES132[3], CORTES132[4], -18, -15, 4.9, 4.6, AT, 36, 0.3);
    const ko = ease(t, 7.3, 7.75);
    EZT({ e: t < 7.2 ? 'perplexo' : 'serenoN', look: lerp(-0.2, -0.6, ko), cabeca: -4 * ko, ergue: 0.28 * (1 - ease(t, 6.95, 7.35)), queixo: 0.1 * ease(t, 6.95, 7.35) * (1 - ko) });
    feixeDesce('ezequiel', FEIXE_O, 1, 1.15); _luzPara = 'ezequiel'; luzVe(CORTES132[3], 99);
    _olhar = { k: 'ezequiel', lado: -1, a: 7.25, b: 7.8 };
  } else if (t < CORTES132[5]) {
    // ——— 05 · "você ouve o que eu falo": do outro lado, mais perto; em "ouve" (9,36) ele ERGUE o rosto para a luz (escuta), as pupilas no centro (regra 71) ———
    _cena = '05 ouve'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZ_T, CORTES132[4], CORTES132[5], 20, 23, 3.55, 3.4, AT, 36, 0.3);
    const ku = ease(t, 9.25, 9.7);
    EZT({ e: 'serenoN', look: lerp(-0.6, 0, ease(t, 9.2, 9.5)), cabeca: -4 * (1 - ease(t, 9.2, 9.5)), ergue: 0.3 * ku });
    feixeDesce('ezequiel', FEIXE_O, 1, 1.15); _luzPara = 'ezequiel'; luzVe(CORTES132[4], 99);
  } else if (t < CORTES132[6]) {
    // ——— 06 · "e vai avisar o povo por mim.": a RUA; o POVO (cort1, pv1, pv3: os mesmos do 01) que Ezequiel vai avisar; os três viram o rosto para a esquerda,
    //      para onde ele estava no 01 (ele fica fora do quadro: o contraplano é o close dele no 07) ———
    _cena = '06 povo'; _foco = [...PK]; _alt = 0.25;
    const al = [(POVO.cort1[0] + POVO.pv3[0]) / 2, 1.0, -0.1]; camMove(t, CORTES132[5], CORTES132[6], pos(al, 8, 8.2, 0.5), pos(al, 6, 7.9, 0.5), al, al, 38);
    const kv = ease(t, 10.45, 10.85);
    for (const k of PK) PV(k, { e: 'serenoN', look: lerp(-0.3, -0.55, kv), cabeca: -3 * kv });   // os três VIRAM para a esquerda, para quem chega (Ezequiel, fora do quadro, de onde ele estava no 01)
    _grupo = { nome: 'o povo', ks: PK, n: 3 };
  } else if (t < CORTES132[7]) {
    // ——— 07 · "aí deus já puxa o caso mais tenso e manda:": Ezequiel no alto da torre, de perto; em "tenso" (13,59) o rosto fica sério e aflito (triste, nada de
    //      raiva) e ele olha para a ESQUERDA, para baixo: a estrada (o contraplano do 08) ———
    _cena = '07 tenso'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZ_T, CORTES132[6], CORTES132[7], -4, -7, 3.6, 3.4, AT, 36, 0.3);
    const ko = ease(t, 13.5, 13.95);
    EZT({ e: t < 13.55 ? 'serenoN' : 'sad', look: lerp(0, -0.6, ko), cabeca: -4 * ko, queixo: 0.18 * ko });
    _contra132 = { k: 'ezequiel', lado: -1 };
  } else if (t < CORTES132[8]) {
    // ——— 08 · "quando eu disser pro ímpio: 'você vai morrer',": a ESTRADA diante da muralha; câmera FIXA; o ÍMPIO entra pela esquerda e anda para a direita de rosto
    //      fechado (abatido, o queixo baixo, sem raiva), inteiro em "ímpio" (15,50). Nada de morte: ele só anda ———
    _cena = '08 impio'; _foco = ['impio']; _alt = 0.25; _dirKey = 'impio';
    const al = [TWX - 9.0, 1.0, IMP_Z]; camAt(pos(al, 0, 7.6, 0.5), al, 38);
    const x = impioAnda(TWX - 9.8, TWX - 8.2, 14.62, 2.46, TESTE && TESTE.startsWith('cara_') ? { e: TESTE.slice(5) } : {});
    _partida = { impio: proj(x, 1.0, IMP_Z)[0] };
  } else if (t < CORTES132[9]) {
    // ——— 09 · "e você ficar quieto,": Ezequiel no alto da torre, ainda olhando a estrada (à esquerda, o olhar do 07/08); [revisão v133] CALADO = a boca FECHADA e o
    //      rosto que VIRA para LONGE da estrada (cabeça, queixo e pupilas juntos, 17,40–17,85: "quieto"), os braços soltos: ele finge não ver (o silêncio que pesa) ———
    _cena = '09 quieto'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZ_T, CORTES132[8], CORTES132[9], 14, 11, 3.9, 3.7, AT, 36, 0.3);
    const kv = ease(t, 17.4, 17.85);
    EZT({ e: 'sad', look: lerp(-0.6, 0.55, kv), cabeca: lerp(-4, 5, kv), queixo: lerp(0.18, 0.3, kv) });
    if (t >= 17.85) _quieto132 = { k: 'ezequiel', longe: 1 };   // (Q1) olha para a DIREITA: longe da estrada (o ímpio vem da esquerda)
  } else if (t < CORTES132[10]) {
    // ——— 10 · "ele morre na maldade dele…": a estrada mais adiante (câmera FIXA): o ímpio SEGUE para a direita, sozinho, abatido. [revisão v133] sem a "nuvem" (ela
    //      escurecia só o caminho dele). Nada de morte na tela ———
    _cena = '10 caminho'; _foco = ['impio']; _alt = 0.25; _dirKey = 'impio';
    const al = [TWX - 7.6, 1.0, IMP_Z]; camAt(pos(al, 22, 7.6, 0.6), al, 38);   // pela DIREITA (o fundo é o muro, a torre da esquerda fica fora da cabeça dele: regra 109)
    const x = impioAnda(TWX - 8.2, TWX - 7.0, 18.32, 1.58);
    _partida = { impio: proj(x, 1.0, IMP_Z)[0] };
  } else if (t < CORTES132[11]) {
    // ——— 11 · "mas a conta cai na sua mão.": Ezequiel no alto da torre, ainda com o rosto virado (como no fim do 09: regra 81); em "cai" (20,67) a mão direita se abre
    //      em CONCHA à frente do corpo e ele baixa o rosto e OLHA para ela em "mão" (21,23): o peso ———
    _cena = '11 conta'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZ_T, CORTES132[10], CORTES132[11], -16, -13, 4.3, 4.1, AT - 0.1, 36, 0.3);
    const kc = ease(t, 20.45, 20.9), kq = ease(t, 20.9, 21.3);
    EZT({ e: 'sad', look: lerp(0.55, 0.45, kq), cabeca: lerp(5, 3, kq), queixo: lerp(0.3, 0.48, kq), ...abreMaos(kc) });
    if (kq > 0.98) _olhaMaos132 = { k: 'ezequiel' };
  } else if (t < CORTES132[12]) {
    // ——— 12 · "e ezequiel fica tipo… pera,": de outro lado, mais aberto; ainda com as mãos em concha (regra 81), ele ERGUE o rosto das mãos, perplexo, em "pera" (22,80)
    //      as mãos descem ———
    _cena = '12 pera'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZ_T, CORTES132[11], CORTES132[12], 18, 15, 5.0, 4.8, AT - 0.1, 36, 0.3);
    const ku = ease(t, 22.0, 22.5), kd = ease(t, 22.6, 23.1);
    EZT({ e: t < 22.0 ? 'sad' : 'perplexo', look: 0.45 * (1 - ku), cabeca: 3 * (1 - ku), queixo: 0.48 * (1 - ku), ergue: 0.15 * ku, ...abreMaos(1 - kd) });
    if (ku < 0.02) _olhaMaos132 = { k: 'ezequiel' };
  } else if (t < CORTES132[13]) {
    // ——— 13 · "como assim, eu vou responder pelo silêncio?": de perto; em "como assim" (23,43) as duas palmas se abrem para cima ao lado do quadril (o PERG2 aprovado)
    //      e ele pergunta, AFLITO (a fala triste: nada do meio-sorriso desconfiado da dúvida) ———
    _cena = '13 silencio'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZ_T, CORTES132[12], CORTES132[13], -2, 1, 3.8, 3.6, AT - 0.15, 36, 0.3);
    const kp = ease(t, 23.35, 23.85) * (1 - ease(t, 25.7, 26.15));
    EZT({ e: t < 23.43 ? 'perplexo' : t < 25.95 ? fala(t, 23.43, 25.92, 'falaTriste', 'sad') : 'serenoN', look: 0, ergue: 0.15, ...angCaminho(SOLTO_O, SERIO, kp), ...(kp > 0.5 ? { concha: true } : {}) });
    _falam.push('ezequiel');
  } else if (t < CORTES132[14]) {
    // ——— 14 · "e deus: 'agora,": Ezequiel DESCEU: ele sai do portão da muralha e anda pela beira da estrada para a DIREITA (câmera FIXA, ≥ 1/3 da largura) ———
    _cena = '14 desce'; _foco = ['ezequiel']; _alt = 0.25; _dirKey = 'desce';
    const al = [EE2[0] - 0.65, 1.0, EE2[1]]; camAt(pos(al, -22, 6.2, 0.45), al, 38);   // pela ESQUERDA (o 15 é de frente: sem jump cut)
    const q = clamp((t - 26.25) / 1.4), x = lerp(EE2[0] - 1.3, EE2[0], q);
    P_('ezequiel', x, EE2[1], { e: 'serenoN', look: -0.3, ...(q > 0 && q < 1 ? passo(t, 6.4) : {}) });
    _partida = { ezequiel: proj(x, 1.0, EE2[1])[0] };
  } else if (t < CORTES132[15]) {
    // ——— 15 · "se você avisar o ímpio pra largar esse caminho e ele não largar,": câmera FIXA na estrada; Ezequiel (à direita) parado, o ímpio vem da esquerda e PARA
    //      diante dele (27,95); em "avisar" (27,77) Ezequiel estende a palma PARA CIMA para ele (regras 58/75) e fala; em "não largar" (30,40) o ímpio VIRA O ROSTO
    //      para o outro lado (a cabeça e o olhar: regra 131) e volta a andar ———
    _cena = '15 aviso'; _foco = ['ezequiel', 'impio']; _alt = 0.25;
    const al = [EE2[0] - 1.0, 1.0, (EE2[1] + IMP_Z) / 2]; camAt(pos(al, -6, 7.8, 0.45), al, 38);
    const kp = ease(t, 27.72, 28.15), kv = ease(t, 30.35, 30.7);
    P_('ezequiel', ...EE2, { e: t < 27.77 ? 'serenoN' : fT2(27.77, 31.06), look: -0.55, ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) });
    _falam.push('ezequiel');
    const xi = t < 30.75 ? lerp(EE2[0] - 1.8, EE2[0] - 1.35, clamp((t - 27.7) / 0.85)) : lerp(EE2[0] - 1.35, EE2[0] - 1.1, clamp((t - 30.75) / 0.45));
    const anda = (t > 27.7 && t < 28.55) || t > 30.75;
    P_('impio', xi, IMP_Z, { e: 'abatido', look: lerp(0.5, -0.8, kv), cabeca: -12 * kv, queixo: 0.12, ...(anda ? passo(t, 6.0) : {}) });
    _aviso132 = { k: 'ezequiel', sd: -1, alvo: 'impio', desde: 28.15, ate: 31.06 };
    if (t >= 30.7) _vira132 = { k: 'impio', de: 'ezequiel' };
  } else if (t < CORTES132[16]) {
    // ——— 16 · "ele morre do mesmo jeito,": a estrada adiante (câmera FIXA): o ímpio SEGUE para a direita, sozinho (sem a "nuvem": revisão v133) ———
    _cena = '16 segue'; _foco = ['impio']; _alt = 0.25; _dirKey = 'impio';
    const al = [EE2[0] + 3.2, 1.3, IMP_Z]; camAt(pos(al, -20, 6.4, 0.3), al, 38);   // pela ESQUERDA (o fundo é a muralha comprida, a torre fica fora do quadro: regra 109)
    const x = impioAnda(EE2[0] + 2.75, EE2[0] + 3.65, CORTES132[15], 1.47, { look: -0.2 });
    _partida = { impio: proj(x, 1.0, IMP_Z)[0] };
  } else if (t < CORTES132[17]) {
    // ——— 17 · "mas você se livra, porque fez sua parte.": Ezequiel na estrada, de perto, EM PAZ: a luz do Senhor acende suave atrás dele em "livra" (33,46) e ele
    //      respira e ergue o rosto (sereno, a boca neutra) ———
    _cena = '17 livra'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EE2, CORTES132[16], CORTES132[17], 194, 191, 4.4, 4.2, 1.3, 36, -0.05);   // de DENTRO da estrada olhando para FORA: atrás dele o campo e os morros (a coluna de luz nunca cruza a muralha: regras 42/140)
    const ku = ease(t, 33.4, 34.0);
    P_('ezequiel', ...EE2, { e: t < 33.4 ? 'sad' : 'serenoN', look: lerp(0.4, 0, ease(t, 32.8, 33.3)), ergue: 0.25 * ku });
    if (t >= 33.3) { feixeDesce('ezequiel', FEIXE_O * ease(t, 33.3, 34.0), 1, 1.15); _luzPara = 'ezequiel'; luzVe(34.0, 99); }
  } else if (t < CORTES132[18]) {
    // ——— 18 · "no fim, o peso não é controlar a escolha de ninguém,": a estrada; Ezequiel olha para onde o ímpio foi (à direita) e balança a cabeça devagar em
    //      "não é controlar" (36,25): ele não segura ninguém ———
    _cena = '18 escolha'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EE2[0] + 0.4, 1.1, EE2[1]]; camMove(t, CORTES132[17], CORTES132[18], pos(al, -24, 6.2, 0.3), pos(al, -21, 5.9, 0.3), al, al, 38);
    const ko = ease(t, 35.4, 35.85);
    P_('ezequiel', ...EE2, { e: 'serenoN', look: 0.6 * ko, cabeca: 3 * ko, nega: 5 * Math.sin((t - 36.3) * 9) * pulso(t, 36.3, 0.9) });
  } else if (t < CORTES132[19]) {
    // ——— 19 · "é não se omitir quando a advertência chega.": de volta ao alto da torre (mais aberto); em "omitir" (38,66) ele estende a palma PARA CIMA para a cidade
    //      lá embaixo, à direita, e FALA (avisa) ———
    _cena = '19 avisa'; _foco = ['ezequiel']; _alt = 0.30;
    closeA(EZ_T, CORTES132[18], CORTES132[19], 24, 21, 6.4, 6.1, AT - 0.3, 36, 0.3);
    const kp = ease(t, 38.55, 39.0);
    EZT({ e: t < 38.6 ? 'serenoN' : fT2(38.62, 40.64), look: 0.55, ...angCaminho(SOLTO_O, FALA_D, kp), ...(kp > 0.5 ? { concha: 'd' } : {}) });
    _falam.push('ezequiel');
  } else if (t < CORTES132[20]) {
    // ——— 20 · "é aquela coisa que dá um frio na barriga:": o rosto dele, de perto: a palma desce, ele respira fundo (o queixo baixa e volta), apreensivo ———
    _cena = '20 frio'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZ_T, CORTES132[19], CORTES132[20], -10, -8, 3.6, 3.4, AT, 36, 0.3);
    const kd = ease(t, 40.85, 41.35), kb = ease(t, 41.9, 42.3) * (1 - ease(t, 42.5, 42.9));
    EZT({ e: t < 41.2 ? 'sad' : t > 42.6 ? 'serenoN' : 'perplexo', look: lerp(0.55, 0, ease(t, 40.9, 41.3)), queixo: 0.2 * kb, ...angCaminho(FALA_D, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'd' } : {}) });
  } else {
    // ——— 21 · "falar a verdade pode não mudar o outro, mas calar muda você.": Ezequiel SERENO no alto da torre, a luz do Senhor atrás dele, as nuvens passando (o vento);
    //      a câmera se afasta devagar e mostra a torre, a cidade e a estrada ———
    _cena = '21 fim'; _foco = ['ezequiel']; _alt = 0.12;
    const al = [EZ_T[0], AT - 0.2, EZ_T[1]]; camMove(t, CORTES132[20], DUR, pos(al, 12, 6.0, -0.2), pos(al, ...(TESTE && TESTE.startsWith('fim_') ? TESTE.slice(4).split('_').map(Number) : [0, 9.2, -0.6])), al, [EZ_T[0] - 0.4, AT - 1.0, EZ_T[1]], 38);
    EZT({ e: 'serenoN', look: 0 });   // PARADO e sereno, a mesma pose do fim do 20 (quando a câmera se afasta ele fica pequeno: quem é pequeno não reage, regras 7/51/193)
    feixeDesce('ezequiel', FEIXE_O * ease(t, CORTES132[20], 43.6), 1, 1.15); _luzPara = 'ezequiel'; luzVe(43.6, 99);
  }
