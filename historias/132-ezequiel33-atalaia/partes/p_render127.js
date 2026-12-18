  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122] o estado do quadro (nada vem do quadro anterior: regra 198); as peças do salão de 122 (manto, chave, trono, estaca) nunca aparecem nesta história
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = false; ESTACA.visible = false; ESTACA_W.visible = false; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  // [127] o estado próprio do quadro
  _fogo127 = null; _contra127 = null; _clama127 = null; _zomba127 = null; _boca127 = null; _escuta127 = null; _luz127 = null;
  amb('rua');
  const luzVe = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // a luz do Senhor À VISTA (a AUDIT L1 mede o ganho dela no pixel: ≥ 40, regra 42)
  const fT2 = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fCh = (a, b) => fala(t, a, b, 'falaChoque', 'choque');
  const fCa = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const ZB = (k, p) => P_(k, ...POVO[k], p), ZK = ['cort1', 'pv1', 'pv3'];
  if (t < CORTES127[1]) {
    // ——— 01 · "jeremias tá aqui só tentando seguir com a vida dele,": a RUA de Jerusalém (a muralha longa ao fundo), câmera FIXA; Jeremias anda devagar pela rua, da
    //      esquerda para a direita (regra 10: ≥ 1/3 da largura, ~0,6 m/s), cansado; o povo ainda fora do quadro, à direita ———
    _cena = '01 segue'; _foco = ['jeremias']; _alt = 0.25; _dirKey = 'segue';
    const al = [JP[0] - 0.75, 1.0, JP[1]]; camAt(pos(al, 0, 7.4, 0.45), al, 38);
    const q = clamp((t - 0.05) / 2.7), x = lerp(JP[0] - 1.55, JP[0], q);
    P_('jeremias', x, JP[1], { e: 'sad', look: 0.3, queixo: 0.1, ...(q > 0 && q < 1 ? passo(t, 6.2) : {}) });
    _partida = { jeremias: proj(x, 1.0, JP[1])[0] };
  } else if (t < CORTES127[2]) {
    // ——— 02 · "mas carregar essa palavra do senhor tá virando um peso real.": Jeremias parado, mais perto; em "palavra do senhor" (3,60) a LUZ do Senhor desce de fora
    //      do quadro ATRÁS dele (o feixe de 108/122, mais largo que os ombros, com a poça; nunca disco) e ele ergue o rosto; em "peso" (5,33) os ombros cedem: o queixo
    //      baixa e o corpo inclina para a frente ———
    _cena = '02 peso'; _foco = ['jeremias']; _alt = 0.30;
    const al = [JP[0], 1.1, JP[1]]; camMove(t, CORTES127[1], CORTES127[2], pos(al, 16, 6.0, 0.35), pos(al, 13, 5.7, 0.35), al, al, 38);
    const kl = ease(t, 3.62, 4.0), kp = ease(t, 5.1, 5.6);
    P_('jeremias', ...JP, { e: kp > 0.3 ? 'sad' : t < 3.9 ? 'sad' : 'serenoN', look: -0.1, ergue: 0.25 * kl * (1 - kp), queixo: 0.32 * kp, lean: 5 * kp });
    if (t >= 3.55) { feixeDesce('jeremias', FEIXE_O * ease(t, 3.55, 4.3), 1, 1.15); _luzPara = 'jeremias'; }   // [revisão 1] a coluna INTEIRA, contínua desde o alto, acende (sem a ponta descendo, que lia disco) luzVe(4.3, 99);   // nada da luz antes de "palavra" (ALIANCA)
  } else if (t < CORTES127[3]) {
    // ——— 03 · "ele solta, meio no limite:": o rosto de Jeremias (≥ 40%), cansado; a luz atrás dos ombros (o contraluz do close, regra 128); ele solta o ar e ergue os
    //      olhos devagar, sem forçar ———
    _cena = '03 limite'; _foco = ['jeremias']; _alt = 0.40;
    closeA(JP, CORTES127[2], CORTES127[3], 17, 14, 3.5, 3.3, 1.3, 34, -0.05);
    const ke = ease(t, 7.2, 7.9);
    P_('jeremias', ...JP, { e: 'sad', look: -0.1, queixo: 0.32 * (1 - ke), ergue: 0.18 * ke, lean: 5 * (1 - ease(t, 6.1, 6.8)) });
    contraluz('jeremias', 1);
  } else if (t < CORTES127[4]) {
    // ——— 04 · "'senhor, tu me convenceu… e eu fui, né; tu foi mais forte e ganhou'.": Jeremias FALA com o Senhor (a luz que desce atrás dele): ergue o rosto em "senhor"
    //      (8,32), a palma ESQUERDA para cima, estendida, em "tu" (9,05) e em "tu foi" (11,34) [revisão 1: sem a mão no peito em "eu fui": ela andava > 5% por quadro]; em "ganhou" (12,26) a mão
    //      desce e a cabeça baixa (rendido, sem raiva) ———
    _cena = '04 ganhou'; _foco = ['jeremias']; _alt = 0.30;
    const al = [JP[0] - 0.2, 1.15, JP[1]]; camMove(t, CORTES127[3], CORTES127[4], pos(al, -16, 5.3, 0.2), pos(al, -19, 5.0, 0.2), al, al, 38);
    const k1 = ease(t, 8.85, 9.25) * (1 - ease(t, 9.75, 10.15)), k2 = 0, k3 = ease(t, 11.2, 11.55) * (1 - ease(t, 12.2, 12.6));   // um gesto de cada vez (o cotovelo não troca de lado)
    const arms = k2 > 0 ? peitoJR(k2) : angCaminho(SOLTO_O, TU_J, Math.max(k1, k3));
    P_('jeremias', ...JP, { e: fT2(8.32, 12.63), look: -0.2, ergue: 0.3 * ease(t, 8.25, 8.6) * (1 - ease(t, 12.2, 12.65)) * (1 - k2), queixo: 0.12 * k2 + 0.25 * ease(t, 12.25, 12.75), ...arms });   // em "eu fui" o rosto baixa um pouco (a mão fica alta no peito: M2)
    if (k2 > 0.98) _peito122 = { ks: ['jeremias'], desde: t };
    _falam.push('jeremias');
    feixeDesce('jeremias', FEIXE_O, 1, 1.15); luzVe(CORTES127[3], 99); _luzPara = 'jeremias';
  } else if (t < CORTES127[6]) {
    if (t < CORTES127[5]) {
      // ——— 05 · "e aí ele olha em volta": Jeremias de meio corpo na rua (o povo fora do quadro, à direita); em "olha" (13,35) ele VIRA a cabeça e os olhos para a
      //      direita, para o povo (regra 131) ———
      _cena = '05 olha'; _foco = ['jeremias']; _alt = 0.30;
      const al = [JP[0] + 0.2, 1.1, JP[1]]; camMove(t, CORTES127[4], CORTES127[5], pos(al, -10, 5.4, 0.3), pos(al, -8, 5.2, 0.3), al, al, 38);
      const ko = ease(t, 13.3, 13.75);
      P_('jeremias', ...JP, { e: 'sad', look: lerp(-0.1, 0.6, ko), cabeca: 4 * ko, queixo: 0.15 * (1 - ko) });
      _olhar = { k: 'jeremias', lado: 1, a: 13.25, b: 13.8 };
    } else {
      // ——— 06 · "e é todo mundo rindo dele o dia inteiro,": o POVO, de frente, olhando para a esquerda (para Jeremias, fora do quadro): em "todo mundo" (14,35) os três
      //      já olham para ele; em "rindo" (14,88) todos RIEM e pv3 aponta à altura do peito (sem encostar, sem raiva) ———
      _cena = '06 rindo'; _foco = [...ZK]; _alt = 0.25;
      const al = [(POVO.cort1[0] + POVO.pv3[0]) / 2, 1.0, -0.1]; camMove(t, CORTES127[5], CORTES127[6], pos(al, -6, 8.2, 0.5), pos(al, -4, 7.9, 0.5), al, al, 38);
      const kr = ease(t, 14.75, 15.1);
      for (const k of ZK) ZB(k, { e: t < 14.8 + 0.03 * k.length ? 'serenoN' : 'ri', look: -0.55, cabeca: -3 * kr, ...(k === 'pv3' ? angCaminho(SOLTO_O, ZOMBA_E, kr) : {}) });
      _grupo = { nome: 'todo mundo', ks: ZK, n: 3 };
      _zomba127 = { ks: ZK, alvo: null };
      _contra127 = { ks: ZK };   // o contraplano do 05: "rindo DELE" pelo olhar casado (E2)
    }
  } else if (t < CORTES127[7]) {
    // ——— 07 · "tipo, 'sério isso?', zombando sem parar.": dois do povo de perto (Jeremias fora do quadro, à esquerda): cort1 abre as palmas ("sério isso?", 16,84) e ri;
    //      pv3 aponta à altura do peito, balança a cabeça e ri em "zombando" (17,86) ———
    _cena = '07 zombando'; _foco = ['cort1', 'pv1']; _alt = 0.40;
    const al = [(POVO.cort1[0] + POVO.pv1[0]) / 2, 1.2, (POVO.cort1[1] + POVO.pv1[1]) / 2]; camMove(t, CORTES127[6], CORTES127[7], pos(al, -16, 6.4, 0.1), pos(al, -13, 6.1, 0.1), al, al, 36);
    const ks = ease(t, 16.6, 17.0), kz = ease(t, 17.6, 17.95);
    ZB('cort1', { e: t < 16.8 ? 'ri' : t < 17.6 ? 'perplexo' : 'ri', look: -0.5, cabeca: -3 * (1 - ks), ...angCaminho(SOLTO_O, SERIO, ks) });
    ZB('pv1', { e: 'ri', look: -0.5, cabeca: -3, ...angCaminho(SOLTO_O, ZOMBA_E, kz), nega: 6 * Math.sin((t - 17.95) * 10) * pulso(t, 17.95, 1.0) });
    _zomba127 = { ks: ['cort1', 'pv1'], alvo: null };
  } else if (t < CORTES127[8]) {
    // ——— 08 · "porque toda vez que ele abre a boca, é só pra gritar 'violência!' e 'destruição!',": Jeremias, de três quartos, com a CIDADE ao fundo (a muralha); abre a
    //      boca em "abre a boca" (20,48) e, em "gritar" (21,43), estende o braço ESQUERDO para a cidade (quase reto, à altura do ombro: regras 36/173) e clama
    //      "violência!" (21,90) e "destruição!" (22,82) com olhos de alarme e a boca em "O" (falaChoque). Só o profeta clamando: nada de violência na tela ———
    _cena = '08 clama'; _foco = ['jeremias']; _alt = 0.30;
    const al = [JP[0] - 0.45, 1.25, JP[1]]; camMove(t, CORTES127[7], CORTES127[8], pos(al, -30, 5.6, 0.0), pos(al, -27, 5.3, 0.0), al, al, 38);
    const kb = ease(t, 21.3, 21.75);
    P_('jeremias', ...JP, { e: t < 20.45 ? 'sad' : fCh(20.48, 23.57), look: -0.6, ergue: 0.12 * kb, ...angCaminho(SOLTO_O, CLAMA, kb) });
    _falam.push('jeremias'); _naoOk = 'jeremias';   // a palma do clamor é a mão ESTENDIDA para a cidade (não a palma de quem fala com alguém)
    if (kb > 0.98) { _clamor = { k: 'jeremias', desde: t }; _clama127 = { k: 'jeremias', sd: -1, alvo: V3(JP[0] - 30, 3.0, -30) }; }
  } else if (t < CORTES127[9]) {
    // ——— 09 · "e a mensagem vira motivo de afronta e escárnio pra ele o tempo todo.": de outro ângulo (mais alto), Jeremias à esquerda (o braço ainda estendido no começo,
    //      regra 81, e descendo 24,0–24,6) e o POVO à direita: em "afronta" (25,33) pv1 balança a cabeça e ri; em "escárnio" (25,84) cort1 aponta e ri ———
    _cena = '09 escarnio'; _foco = ['jeremias', 'cort1', 'pv1']; _alt = 0.25;
    const al = [(JP[0] + POVO.pv1[0]) / 2 - 0.2, 1.0, 0.0]; camMove(t, CORTES127[8], CORTES127[9], pos(al, 14, 9.1, 1.6), pos(al, 12, 8.8, 1.6), al, al, 38);
    const kd = ease(t, 24.0, 24.6), ke = ease(t, 25.7, 26.05);
    P_('jeremias', ...JP, { e: t < 24.2 ? 'choque' : 'sad', look: 0.5, cabeca: 2, queixo: 0.2 * kd, ...angCaminho(CLAMA, SOLTO_O, kd) });
    ZB('cort1', { e: t < 25.7 ? 'serenoN' : 'ri', look: -0.55, ...angCaminho(SOLTO_O, ZOMBA_E, ke) });
    ZB('pv1', { e: t < 25.2 ? 'serenoN' : 'ri', look: -0.55, nega: 5 * Math.sin((t - 25.3) * 10) * pulso(t, 25.3, 0.9) });
    _zomba127 = { ks: ['cort1', 'pv1'], alvo: 'jeremias' };
  } else if (t < CORTES127[10]) {
    // ——— 10 · "aí ele decide na marra: 'chega,'": o rosto de Jeremias (≥ 40%); em "decide" (28,01) o olhar firma (triste, nada de raiva) e, em "chega" (29,19), a palma
    //      DIREITA à frente do peito (o "não" da regra 3) e a cabeça balança ———
    _cena = '10 chega'; _foco = ['jeremias']; _alt = 0.40;
    closeA(JP, CORTES127[9], CORTES127[10], -14, -11, 4.3, 4.1, 1.3, 34, -0.05);   // [revisão 1] mais aberto (≈ 65%): a palma sobe sem passar de 5% da largura por quadro
    const kc = chegaKr(t);   // o "chega" (29,19–29,64); a mão desce reta no close e termina de descer no 11 (chegaArms)
    P_('jeremias', ...JP, { e: t < 29.15 ? 'sad' : fT2(29.19, 29.64), look: lerp(0.4, 0.1, ease(t, 27.9, 28.3)), queixo: 0.2 * (1 - ease(t, 27.9, 28.3)), nega: 5 * Math.sin((t - 29.3) * 10) * pulso(t, 29.3, 0.6), ...chegaArms(t), ...(kc > 0.5 ? { palmasK: CHEGA.palmasK } : {}) });
    if (kc > 0) _naoOk = 'jeremias'; if (kc > 0.98 && t < 29.62) _nao = { k: 'jeremias', sd: 1 };
    _falam.push('jeremias');
  } else if (t < CORTES127[11]) {
    // ——— 11 · "não vou mais lembrar dele, nem falar mais no nome dele.": câmera FIXA; Jeremias VIRA o rosto para longe do povo (à direita) e se AFASTA para a ESQUERDA,
    //      para o lado da casa dele (regra 38: ≥ 1/3 da largura, de perfil), e em "falar" (31,26) cobre a BOCA com a mão direita (o desenho aprovado maoBoca de 035) ———
    _cena = '11 afasta'; _foco = ['jeremias']; _alt = 0.25; _dirKey = 'afasta';
    const al = [JP[0] - 0.75, 1.0, JP[1]]; camAt(pos(al, 0, 7.2, 0.45), al, 38);
    const q = clamp((t - 30.1) / 1.3), x = lerp(JP[0], JP[0] - 1.5, q);
    const kn = ease(t, 30.0, 30.35), kb2 = t >= 31.22;   // a mão sobe à boca em 0,47 s (30,75–31,22: regra 2), chega em "falar" (31,26)
    P_('jeremias', x, JP[1], { e: 'sad', look: lerp(0.1, -0.6, kn), cabeca: -3 * kn, queixo: 0.15 * kn, ...(q > 0 && q < 1 ? passo(t, 6.2) : {}), ...(t < 30.23 ? chegaArms(t) : bocaSobeQ(t, 30.72, 31.22)) });
    _partida = { jeremias: proj(x, 1.0, JP[1])[0] };
    if (kb2) _boca127 = { k: 'jeremias' };
  } else if (t < CORTES127[12]) {
    // ——— 12 · "só que do nada, por dentro, é como um fogo ardendo no coração, preso nos ossos,": diante da parede de barro da casa dele, de perto; a mão ainda na boca
    //      (regra 81) e, em "por dentro" (33,70), a mão desce para o PEITO e um brilho QUENTE e macio acende ATRÁS do peito (regra 13), cresce em "fogo" (34,98) e
    //      "coração" (35,95) e se espalha em "ossos" (37,21); o rosto surpreso, sem dor ———
    _cena = '12 fogo'; _foco = ['jeremias']; _alt = 0.40;
    closeA(JD, CORTES127[11], CORTES127[12], 0, 0, 4.5, 3.4, 1.25, 34, -0.05);   // [revisão 1] começa mais aberto (o giro da esquerda ao peito, 34,16, cabe em 5% por quadro) e se aproxima
    const kd0 = t >= 33.62, kg = giroK(t, 34.163, 34.433), kr = ease(t, 34.433, 34.75), kd = kr, kf = 0.25 * ease(t, 33.75, 34.3) + 0.35 * ease(t, 34.95, 35.6) + 0.2 * ease(t, 35.9, 36.4) + 0.2 * ease(t, 37.0, 37.5);
    P_('jeremias', ...JD, { e: t < 33.75 ? 'sad' : 'perplexo', look: 0, queixo: 0.22 * ease(t, 35.2, 35.9), ...dirEm(peitoGiro(kg, kr), bocaSai(t, 33.62, 34.12)) });   // primeiro a direita desce da boca PELA FRENTE do corpo (33,62–34,07); só com ela abaixo do cinto a esquerda sobe ao peito (34,12–34,6)
    if (kd >= 1) _peito122 = { ks: ['jeremias'], desde: t }; else if (!kd0) _boca127 = { k: 'jeremias' };
    fogoPeito('jeremias', kf, Math.sin(t * 5));
  } else if (t < CORTES127[13]) {
    // ——— 13 · "e ele tenta segurar, tenta mesmo…": mais perto e de outro lado; a mão ESQUERDA no peito e a DIREITA de volta à boca (segura a palavra), o queixo baixo;
    //      o brilho pulsa, grande ———
    _cena = '13 segura'; _foco = ['jeremias']; _alt = 0.40;
    closeA(JD, CORTES127[12], CORTES127[13], 20, 17, 4.1, 3.9, 1.15, 34, -0.05);   // mais aberto que o 12 (o corte muda o tamanho ≥ 15%, regra 78); o alto do quadro abaixo do beiral da casa (v 2,9 m: regra 68)
    const kb2 = t >= 38.22;
    P_('jeremias', ...JD, { e: t < 38.22 ? 'perplexo' : 'sad', look: 0.1, queixo: 0.22, ...dirEm(PEITO_JR, bocaSobe(t, 37.72, 38.22)) });   // a direita sobe à boca em 0,45 s, pela frente, por fora da mão do peito
    _peito122 = { ks: ['jeremias'], desde: CORTES127[12] }; if (kb2) _boca127 = { k: 'jeremias' };
    fogoPeito('jeremias', 1, Math.sin(t * 6));
  } else if (t < CORTES127[14]) {
    // ——— 14 · "mas não dá, simplesmente não dá.": a mão sai da boca (40,55–41,1), ele ERGUE o rosto (regra 71: pupilas no centro) e respira; o brilho cresce mais
    //      (macio, sempre atrás do peito); em "simplesmente" (41,54) a mão do peito também solta: ele não segura mais ———
    _cena = '14 nao da'; _foco = ['jeremias']; _alt = 0.40;
    closeA(JD, CORTES127[13], CORTES127[14], -18, -15, 4.7, 4.5, 1.05, 34, -0.05);   // [revisão 1] mais aberto que o 13 (≈ 60%): a mão do peito desce sem passar de 5% por quadro
    const kl0 = t >= 40.55, kr14 = 1 - ease(t, 41.55, 41.85), kg14 = 1 - giroK(t, 41.85, 42.1), kc = 1 - kr14 /* [revisão 1] a mão do peito solta pelo caminho do giro, ao contrário (antes: angCaminho, 9% da largura num quadro) */, ku = ease(t, 41.6, 42.3);   // "simplesmente não dá" (41,54): a mão do peito também solta
    P_('jeremias', ...JD, { e: t < 40.6 ? 'sad' : 'perplexo',   /* [revisão 1] nada de 'calmo' no close (o meio sorriso lia presunção): perplexo até o corte */ look: 0, queixo: 0.22 * (1 - ease(t, 40.75, 41.3)), ergue: 0.3 * ku, ...dirEm(peitoGiro(kg14, kr14), bocaSaiR(t, 40.55, 41.15)) });
    if (kc <= 0) _peito122 = { ks: ['jeremias'], desde: CORTES127[13] }; if (!kl0) _boca127 = { k: 'jeremias' };
    fogoPeito('jeremias', 1 + 0.25 * ease(t, 40.6, 41.4), Math.sin(t * 6));
  } else if (t < CORTES127[15]) {
    // ——— 15 · "no fim, é esse tipo de coisa que não deixa a pessoa ficar em silêncio,": a rua de novo; Jeremias diante do povo FALA, sereno, a palma DIREITA para cima
    //      estendida para eles (regra 75); o brilho fica (menor) atrás do peito; em "silêncio" (46,37) o povo PARA de rir e olha para ele ———
    _cena = '15 fala'; _foco = ['jeremias', 'cort1', 'pv1']; _alt = 0.30;
    const al = [(JF[0] + POVO.pv1[0]) / 2, 1.1, 0.0]; camMove(t, CORTES127[14], CORTES127[15], pos(al, -8, 8.0, 0.3), pos(al, -6, 7.8, 0.3), al, al, 38);
    const kp = ease(t, 44.6, 45.1), ks = ease(t, 46.2, 46.6);
    P_('jeremias', ...JF, { e: t < 43.79 ? 'perplexo' : fCa(43.79, 46.83), look: 0.55, ergue: 0.3 * (1 - ease(t, 43.45, 44.0)) /* o rosto erguido do fim do 14 (continuidade) */, ...angCaminho(SOLTO_O, FALA_D, kp), ...(kp > 0.5 ? { concha: 'd' } : {}) });
    _falam.push('jeremias');
    for (const k of ['cort1', 'pv1']) ZB(k, { e: t < 46.3 ? 'ri' : 'perplexo', look: -0.55, cabeca: -2 * ks });   // 'perplexo': param, tocados, sem sorriso (o serenoN de pv1 vira sorriso: cílios)
    _escuta127 = { ks: ['cort1', 'pv1'], desde: 46.7 };
    fogoPeito('jeremias', 0.7, Math.sin(t * 5));
  } else {
    // ——— 16 · "mesmo quando tudo em volta tá contra.": mais perto, Jeremias e cort1 (quem mais zombava): Jeremias fala sereno, a palma para cima; cort1 PAROU e escuta
    //      (sério, sem sorriso); a câmera se afasta devagar até o fim ———
    _cena = '16 contra'; _foco = ['jeremias', 'cort1']; _alt = 0.30;
    const al = [(JF[0] + POVO.cort1[0]) / 2, 1.1, 0.1]; camMove(t, CORTES127[15], DUR, pos(al, 10, 5.4, 0.3), pos(al, 12, 6.2, 0.4), al, al, 38);
    P_('jeremias', ...JF, { e: fCa(47.09, 48.89), look: 0.55, ...FALA_D });
    _falam.push('jeremias');
    ZB('cort1', { e: 'perplexo', look: -0.55, cabeca: -2 });
    _escuta127 = { ks: ['cort1'], desde: CORTES127[15] };
    fogoPeito('jeremias', 0.85, Math.sin(t * 5));
  }
