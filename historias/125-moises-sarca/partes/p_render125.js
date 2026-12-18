  // ═════════ [125] os PLANOS (tempos CONFERIDOS no áudio: JSON + whisper.cpp + silêncios; ver partes/corrigir_tempos.py e partes/tempos_125.json) ═════════
  HOREB_M.visible = true; PICO_M.visible = false;
  FOGO_S.visible = false; _fogoS = null; SANDALIAS.visible = false; _luzMao = null; _luzCaj = null; _faiscas = [];
  _sarcaVista = false; _chamados = null; _recua = null; _cobre = null; _aceita = null; _visaoEG = null; _maoPeitoD = null;
  const cc = ([p, l, f]) => camAt(p, l, f);
  const ccM = (a, b, A, B) => camMove(t, a, b, A[0], B[0], A[1], B[1], A[2], B[2]);
  const fCo = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const fAn = (a, b) => fala(t, a, b, 'falaTriste', 'sad');   // (o par com os MESMOS olhos: OLHOS_FALA)
  const DESC = { pesDescalcos: true };   // descalço depois das sandálias (do 12 em diante, no Horeb)
  const sarca = (k = 1, cr = 1, ts = []) => { _sarcaVista = true; fogoSarca(t, k, cr, pulsoF(t, ts)); };
    const M_ = (x, z, p) => { P_('moises', x, z, { e: 'serenoN', ...CAJ, cajado: true, ...p }); if (p.pesDescalcos) sandaliasEm(SAND_P); };   // (descalço = no Horeb depois do 12: as sandálias SEMPRE no chão, no lugar delas)
  if (t < 2.44) {
    // ——— 01 · "moisés tá de boa, só tocando o rebanho": o deserto; Moisés com o cajado no meio do rebanho, tranquilo; a câmera chega devagar ———
    _cena = '01 de boa'; _foco = ['moises']; _alt = 0.25;
    amb('deserto');
    const al = [FL1[0] - 0.55, 0.9, FL1[1] + 0.5]; camMove(t, 0, 2.44, pos(al, 0, 8.4, 1.2), pos(al, 0, 7.9, 1.1), al, al, 40);   // (Moisés à esquerda, o rebanho à direita; no 02 ele está à direita: sem jump cut)
    rebanhoH(t, FL1, 9);
    M_(...M01, { e: 'alegre', look: 0.3 });
  } else if (t < 4.05) {
    // ——— 02 · "do sogro, jetro, no deserto,": a TENDA de Jetro; Jetro (o sogro, idoso) diante dela mostra Moisés e o caminho com a palma para CIMA (regras 58/75);
    //      Moisés, com o cajado, sorri para ele ———
    _cena = '02 jetro'; _foco = ['jetro', 'moises']; _alt = 0.25;
    amb('deserto');
    const al = [(J02[0] + M02[0]) / 2, 0.95, (J02[1] + M02[1]) / 2]; camMove(t, 2.44, 4.05, pos(al, 4, 7.6, 0.3), pos(al, 2, 7.35, 0.3), al, al, 38);
    P_('jetro', ...J02, { e: 'alegre', look: 0.5, ...reta(SOLTO_O, TU_JD, ease(t, 2.75, 3.15)) });
    M_(...M02, { e: 'alegre', look: -0.45 });
  } else if (t < 5.85) {
    // ——— 03 · "vida simples e repetitiva.": Moisés de perto, sereno (as ovelhas, perto demais da câmera, saem do quadro: o corte do rebanho); olha para um lado e para o outro (a rotina) ———
    _cena = '03 simples'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('desertoC');
    closeA(M01, 4.05, 5.85, -10, -7, 3.4, 3.2, 1.3, 34, -0.05);
    rebanhoH(t, FL1, 9);
    M_(...M01, { e: t < 4.5 ? 'alegre' : 'serenoN', look: 0.35 * Math.sin((t - 4.05) * 2.0) });
  } else if (t < 7.50) {
    // ——— 04 · "aí ele chega no horebe e vê": o HOREB grande ao fundo; câmera FIXA; Moisés ENTRA andando pela esquerda com o cajado (para a DIREITA: regra 104) e para; em
    //      "vê" (7,16) vira a cabeça e os olhos para a DIREITA, para onde está a sarça (regra 131) ———
    _cena = '04 horeb'; _foco = ['moises']; _alt = 0.25; _dirKey = 'vai';
    amb('horeb');
    const al = [HB - 6.6, 1.6, 0.8]; camAt(pos(al, 0, 8.6, 0.2), al, 40);
    const q = clamp((t - 5.9) / 1.05), x = lerp(HB - 7.65, HB - 6.0, sm(q) * 0.2 + q * 0.8), anda = q > 0 && q < 1, ko = ease(t, 7.0, 7.4);
    M_(x, 0.9, { e: t < 7.1 ? 'serenoN' : 'perplexo', look: lerp(0.1, 0.6, ko), cabeca: 5 * ko, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { moises: proj(x, 1.0, 0.9)[0] };
    _olhar = { k: 'moises', lado: 1, a: 6.95, b: 7.45 };
  } else if (t < 10.68) {
    // ——— 05 · "uma sarça pegando fogo… só que ela não vira cinza nunca,": [r2 · 6] UM plano só (o 05 e o 06 juntos: nada de jump cut na sarça): a SARÇA diante do
    //      paredão escuro (≥ 25% da altura: regra 8); em "pegando" (7,96) o fogo PEGA no alto dela e cresce em 0,5 s; a câmera dá a volta devagar até o outro lado
    //      (as folhas de baixo e do meio continuam verdes e à vista: nada escurece, nada encolhe) ———
    _cena = '05 sarca'; _foco = []; _alt = 0;
    amb('horeb');
    const al = [SARCA.x, 0.8, SARCA.z]; camMove(t, 7.50, 10.68, pos(al, -8, 4.9, 0.3), pos(al, 12, 5.1, 0.27), al, al, 38);
    sarca(ease(t, 7.9, 8.4));
    _obj = ['sarça', [SARCA_G]]; _objMin = 0.25;
  } else if (t < 13.80) {
    // ——— 07 · "e ele fica tipo 'pera, vou chegar mais perto pra ver qual é'.": Moisés em MV e a sarça ao fundo, à direita; câmera FIXA; "pera" (11,73) com a palma para
    //      cima, sem entender; em "chegar" (12,28) anda até MP, mais perto do fogo ———
    _cena = '07 pera'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1);
    cc(camDois(MP, 8.2, 1.0, 38, 0.35, -0.18, 0.6));   // (ancorada no PONTO DE CHEGADA: ele nunca passa na frente da sarça)
    const q = clamp((t - 12.30) / 1.3), x = lerp(MV[0], MP[0], q), z = lerp(MV[1], MP[1], q), anda = q > 0 && q < 1;
    const kp = ease(t, 11.45, 11.85) * (1 - ease(t, 12.1, 12.45));
    M_(x, z, { e: t < 11.3 ? 'perplexo' : fCo(11.32, 13.6), look: 0.55, cabeca: 4, ...reta(CAJ, PEDE_M, kp), ...(anda ? passo(t, 6.0) : {}) });
    _falam.push('moises');
  } else if (t < 16.22) {
    // ——— 08 · "do nada uma voz chama do meio do fogo:": a sarça de perto: a VOZ = a chama que PULSA (sobe e brilha) a cada palavra; nenhuma figura ———
    _cena = '08 voz'; _foco = []; _alt = 0;
    amb('horeb');
    const al = [SARCA.x, 0.8, SARCA.z]; camMove(t, 13.80, 16.22, pos(al, -18, 5.3, 0.5), pos(al, -16, 5.1, 0.5), al, al, 38);
    sarca(1, 1, [14.59, 14.81, 15.37, 15.82]);
    _obj = ['sarça', [SARCA_G]]; _objMin = 0.25; _chamados = { ts: [14.59, 14.81, 15.82] };
  } else if (t < 17.85) {
    // ——— 09 · "'moisés! moisés!',": Moisés de perto (o momento-título, ≥ 40%), a sarça atrás à direita; a cada "moisés!" (16,35 · 17,10) a chama pulsa; ele se ASSUSTA
    //      (olhos de choque, nada de sorriso) e vira o rosto para o fogo ———
    _cena = '09 chama'; _foco = ['moises']; _alt = 0.30;
    amb('horebC'); sarca(1, 1, [16.35, 17.10]);
    ccM(16.22, 17.85, camDois(MP, 7.0, 1.2, 34, 0.1, -0.43, 0.45), camDois(MP, 6.8, 1.2, 34, 0.1, -0.43, 0.45));   // [r2 · 3] a sarça INTEIRA, a ≥ 5% da borda direita
    const ko = ease(t, 16.35, 16.75);
    M_(...MP, { e: t < 16.4 ? 'perplexo' : 'choque', look: lerp(0.2, 0.6, ko), cabeca: 5 * ko });
    _chamados = { ts: [16.35, 17.10] }; _olhar = { k: 'moises', lado: 1, a: 16.3, b: 16.8 };
  } else if (t < 19.32) {
    // ——— 10 · "e ele: 'tô aqui',": Moisés de frente, de perto; a mão DEITADA no peito, ABAIXO da barba (regras 183/199), responde de olhos ABERTOS e firmes, sem sorriso ———
    _cena = '10 to aqui'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC'); sarca(1);
    closeA(MP, 17.85, 19.32, -14, -11, 3.4, 3.25, 1.35, 34, -0.04);
    const kp = ease(t, 18.3, 18.65) * (1 - ease(t, 19.0, 19.3));   // (a mão no peito no "tô aqui" e de volta ao lado antes do corte: o plano aberto seguinte não tem mão no peito)
    M_(...MP, { e: t < 18.7 ? 'choque' : 'serenoN', look: 0.6, cabeca: 5, ...peitoM(kp) });   // [r3] "tô aqui" na voz do NARRADOR: Moisés responde com o gesto, olhos ABERTOS e serenos, boca fechada (nada de pálpebra a meio nem meio sorriso)
    if (t < 19.0) _maoPeitoD = { k: 'moises', desde: 18.65 };   // [r3] (a checagem da mão no peito volta a valer: tinha caído dentro do comentário)
  } else if (t < 22.08) {
    // ——— 11 · "só que a voz já corta: 'não chega mais,": de lado, os dois no quadro; Moisés dá meio passo para o fogo e, em "não" (20,82), a chama pulsa e ele PARA e se
    //      inclina para trás ———
    _cena = '11 nao chega'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [20.12, 20.82, 20.97, 21.30]);
    cc(camDois(MP, 6.7, 1.0, 38, 0.3, -0.43, 0.45));
    const kp = ease(t, 19.5, 19.85) * (1 - ease(t, 19.9, 20.2)), kr = ease(t, 20.85, 21.25);
    const kd = ease(t, 21.85, 22.05);   // [r2 · 4] em "tira" (21,91) ele olha para os PÉS (o insert das sandálias entra em 22,08, antes de "sandálias")
    M_(...MP, { e: t < 20.85 ? 'serenoN' : 'perplexo', look: lerp(0.6, 0.15, kd), cabeca: 4 * (1 - kd), queixo: 0.4 * kd, lean: 3 * kp - 4 * kr });
    sandaliasEm(SAND_P);
    _chamados = { ts: [20.82] };   // (aqui ele só PARA e se inclina: o RECUO de fato é no 12 e no 33)
  } else if (t < 24.20) {
    // ——— 13 · [r2 · 4] "…sandálias, aqui é terra santa…" (entra em 22,08: cobre a palavra "sandálias", 22,17–22,69): o INSERT das sandálias no chão (≥ 10% da altura: regra 27), visto do lado do fogo, baixo; atrás, Moisés DESCALÇO, inteiro (regra 76) ———
    _cena = '13 terra santa'; _foco = []; _alt = 0; _insert = true;
    amb('horebI');
    const C = SAND_P.clone().add(V3(U_S[1] * 1.9, 0.85, -U_S[0] * 1.9));   // de LADO (perpendicular à linha sarça–Moisés): os dois ficam fora do quadro, um de cada lado
    camMove(t, 22.08, 24.20, [C.x, C.y, C.z], [C.x - 0.06 * U_S[1], C.y - 0.03, C.z + 0.06 * U_S[0]], [SAND_P.x, 0.03, SAND_P.z], [SAND_P.x, 0.03, SAND_P.z], 28);
    sandaliasEm(SAND_P); sarca(1);
    M_(...MB, { ...DESC, e: 'perplexo', look: 0.2, queixo: 0.3 });
    _obj = ['sandálias', [SANDALIAS]]; _objMin = 0.10;
  } else if (t < 27.10) {
    // ——— 14 · "eu sou o Deus de abraão, isaque e jacó",": os dois de longe, a sarça grande à direita; a chama pulsa em "Deus" e em cada nome; Moisés escuta, reverente ———
    _cena = '14 deus de abraao'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [24.42, 24.88, 25.52, 26.07, 26.57]); sandaliasEm(SAND_P);
    ccM(24.20, 27.10, camDois(MB, 6.6, 1.0, 38, 0.4, -0.45, 0.4), camDois(MB, 6.2, 1.0, 38, 0.4, -0.45, 0.4));
    M_(...MB, { ...DESC, e: 'perplexo', look: 0.55, cabeca: 4 });
    _chamados = { ts: [24.88] };
  } else if (t < 30.85) {
    // ——— 15 · "e moisés cobre o rosto na hora. deus manda a real:" [r4 · 1: o 15 e o 16 viram UM plano] os dois, Moisés à esquerda e a sarça ACESA à direita (o lado
    //      oposto ao rosto); em "cobre" (27,79) ele SE CURVA para a FRENTE em 0,4 s DENTRO do plano: o queixo vai ao peito, o tronco inclina 6° (≤ 12°), a cabeça se
    //      DESLOCA para longe do fogo sem tombar de lado; olhos APERTADOS de temor (nunca o arco de sono) e depois abertos e aflitos, para o chão. O ROSTO continua
    //      desenhado (regra 125), nenhuma mão perto da barba (regra 199); a chama pulsa em "deus" e "real" ———
    _cena = '15 cobre'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [29.78, 30.41]); sandaliasEm(SAND_P);
    ccM(27.10, 30.85, camDois(MB, 8.6, 1.0, 38, 0.7, -0.35, 0.42), camDois(MB, 7.6, 1.0, 38, 0.7, -0.35, 0.42));
    const kc = ease(t, 27.85, 28.25);
    M_(...MB, { ...DESC, ...CAJ, ...CURVA(kc), e: t < 27.9 ? 'perplexo' : t < 29.6 ? 'temor' : 'angustia', look: lerp(0.4, -0.7, kc) });
    _cobre = { k: 'moises', palavra: 27.79 };
    _chamados = { ts: [29.78] };
  } else if (t < 32.80) {
    // ——— 17 · [VISÃO: moldura dourada] "viu a aflição do povo no egito,": o Egito: gente CANSADA e TRISTE junto das pilhas de tijolo de barro, as pirâmides ao longe (nada de
    //      chicote, capataz ou dor à mostra); a câmera passa devagar ———
    _cena = '17 egito'; _foco = Object.keys(POVO_EG); _alt = 0.20; parab();
    amb('visao');
    const al = [EG, 0.95, 0.55]; camMove(t, 30.85, 32.80, pos(al, 5, 8.6, 0.6), pos(al, 2, 8.4, 0.6), al, al, 38);
    for (const [k, [x, z]] of Object.entries(POVO_EG)) P_(k, x, z, { e: 'abatido', look: 0, queixo: 0.55 });   // [r2 · 2] TRISTES e abatidos (sobrancelhas de tristeza, as pontas de dentro ALTAS; a cabeça baixa), nada de cara fechada
    _grupo = { nome: 'o povo', ks: Object.keys(POVO_EG), n: 3 }; _visaoEG = 'egito';
  } else if (t < 33.85) {
    // ——— 18 · [VISÃO] "ouviu o clamor,": mais perto de dois deles: em "clamor" (33,39) ERGUEM o rosto para o alto (os olhos firmes, a boca triste: regra 36; as mãos
    //      baixas, nenhuma acima do ombro) ———
    _cena = '18 clamor'; _foco = ['viz2', 'mul1']; _alt = 0.25; parab();
    amb('visaoC');
    const A = POVO_EG.viz2, Bm = POVO_EG.mul1, al = [(A[0] + Bm[0]) / 2, 1.05, (A[1] + Bm[1]) / 2]; camMove(t, 32.80, 33.85, pos(al, -4, 5.9, 0.2), pos(al, -3, 5.7, 0.2), al, al, 38);
    const ku = ease(t, 33.1, 33.5);
    for (const k of ['viz2', 'mul1']) P_(k, ...POVO_EG[k], { e: ku < 0.5 ? 'abatido' : 'angustia', look: 0, queixo: 0.55 * (1 - ku), ergue: 0.5 * ku });   // [r2 · 2] (abatido → angústia: a MESMA família triste)
    _clamor = { k: 'viz2', desde: 33.5 }; _visaoEG = 'clamor';
  } else if (t < 36.20) {
    // ——— 19 · [VISÃO] "vai livrar e levar pra uma terra boa,": a TERRA BOA (o pasto verde de 115, o rebanho, as árvores); três do mesmo povo, agora de cabeça erguida e
    //      sorrindo, olham em volta (a câmera chega devagar) ———
    _cena = '19 terra boa'; _foco = Object.keys(POVO_TB); _alt = 0.25; parab();
    amb('visao');
    const al = [TB0[0] - 0.02, 0.95, TB0[1] + 0.25]; camMove(t, 33.85, 36.20, pos(al, -12, 9.0, 0.6), pos(al, -15, 8.6, 0.6), al, al, 38);
    rebanho(t, 0); REBANHO.forEach(a => a.G.visible = false);   // [r3] sem ovelhas na terra boa: as três que sobravam no quadro ficavam atrás dos ombros (regra 105)
    const ko = ease(t, 34.4, 34.9);
    for (const [k, [x, z]] of Object.entries(POVO_TB)) P_(k, TB0[0] + x, TB0[1] + z, { e: t < 34.3 ? 'angustia' : 'alegre', look: (x < 0 ? 0.3 : x > 0 ? -0.3 : 0.2) * ko, ergue: 0.25 * ko });
    _grupo = { nome: 'o povo', ks: Object.keys(POVO_TB), n: 3 }; _visaoEG = 'terra';
  } else if (t < 37.45) {
    // ——— 20 · "e aí solta a missão:": de volta ao Horeb, Moisés de perto, de pé e de rosto descoberto, vira o olhar para o fogo ———
    _cena = '20 missao'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC'); sarca(1);
    closeA(MB, 36.20, 37.45, 16, 14, 3.4, 3.3, 1.35, 34, -0.04);
    const ko = ease(t, 36.5, 36.9);   // [r2 · 1] SEM o cobre-rosto: ele já está de pé, de rosto descoberto, e olha para o fogo
    M_(...MB, { ...DESC, e: 'serenoN', look: lerp(0.1, 0.5, ko), cabeca: 4 * ko });
  } else if (t < 40.30) {
    // ——— 21 · "'vai, eu te envio a faraó pra tirar meu povo de lá',": os dois; a chama pulsa em "vai", "envio", "faraó", "tirar", "povo"; Moisés, surpreso, escuta ———
    _cena = '21 envio'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [37.65, 38.22, 38.52, 39.13, 39.59]); sandaliasEm(SAND_P);
    ccM(37.45, 40.30, camDois(MB, 5.6, 1.0, 38, 0.3, -0.42, 0.45), camDois(MB, 5.3, 1.0, 38, 0.3, -0.42, 0.45));
    M_(...MB, { ...DESC, e: t < 37.75 ? 'serenoN' : 'perplexo', look: 0.55, cabeca: 4 });
    _chamados = { ts: [37.65] };
  } else if (t < 43.15) {
    // ——— 22 · "e moisés, 'quem sou eu pra encarar faraó?'.": Moisés de perto, aflito; a mão DEITADA no peito (abaixo da barba) em "quem sou eu" ———
    _cena = '22 quem sou eu'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    closeA(MB, 40.30, 43.15, -12, -9, 3.4, 3.25, 1.35, 34, -0.04);
    const kp = ease(t, 41.3, 41.75) * (1 - ease(t, 42.75, 43.1));
    M_(...MB, { ...DESC, e: t < 40.7 ? 'perplexo' : t < 41.6 ? 'angustia' : fAn(41.68, 43.0), look: 0.2, ...peitoM(kp) });
    _falam.push('moises'); if (t < 42.75) _maoPeitoD = { k: 'moises', desde: 41.8 };
  } else if (t < 45.40) {
    // ——— 23 · "e deus: 'eu vou estar contigo;": Moisés e a sarça; em "contigo" (44,78) a luz QUENTE chega por TRÁS dos ombros dele (Deus só como luz: regras 13/80) e o rosto
    //      se acalma ———
    _cena = '23 contigo'; _foco = ['moises']; _alt = 0.30; _prot = 'moises';
    amb('horeb'); sarca(1, 1, [43.48, 44.16, 44.78]);
    ccM(43.15, 45.40, camDois(MB, 6.0, 1.2, 36, 0.2, -0.42, 0.5), camDois(MB, 5.8, 1.2, 36, 0.2, -0.42, 0.5));
    const kl = ease(t, 44.5, 45.1);
    M_(...MB, { ...DESC, e: kl < 0.5 ? 'sad' : 'serenoN', look: 0.5, cabeca: 4, });
    // [r3 · 2] sem contraluz no plano dos dois: o quad atrás de Moisés era cortado pelo chão nos pés dele (a borda reta de luz no chão, regra 140)
  } else if (t < 48.45) {
    // ——— 24 · "o sinal é que depois vocês vão servir a Deus nesse monte",": o MONTE Horeb INTEIRO, de longe, o céu acima do pico, a sarça acesa pequena no pé dele;
    //      a câmera chega devagar (o lugar onde o povo vai servir a Deus) ———
    _cena = '24 monte'; _foco = []; _alt = 0;
    amb('horeb'); sarca(1, 1, [45.66, 47.44]); sandaliasEm(SAND_P);
    HOREB_M.visible = false; PICO_M.visible = true; _obj = ['monte', [PICO_M]];   // [r2 · 5] o Horeb INTEIRO de longe: o pico e as duas encostas no quadro, com a sarça acesa PEQUENA no pé (a escala)
    camMove(t, 45.40, 48.45, [HB + 0.4, 2.2, 66], [HB + 0.3, 2.2, 63], [HB + 0.5, 7.4, -34], [HB + 0.5, 7.6, -34], 40);
  } else if (t < 51.30) {
    // ——— 25 · "e quando moisés pergunta 'e se me cobrarem o nome?',": Moisés de perto, com a palma direita para CIMA estendida para o fogo, perguntando ———
    _cena = '25 nome'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    closeA(MB, 48.45, 51.30, 8, 6, 3.6, 3.45, 1.35, 34, -0.04);
    const kp = ease(t, 49.95, 50.4);
    M_(...MB, { ...DESC, e: t < 50.3 ? 'perplexo' : fCo(50.36, 51.16), look: 0.5, cabeca: 3, ...reta(CAJ, TU_M, kp) });
    _falam.push('moises');
  } else if (t < 53.30) {
    // ——— 26 · "vem: 'eu sou o que sou…": a SARÇA de perto: a chama SOBE e brilha forte em cada palavra do nome (sem letra nenhuma: regra 20) ———
    _cena = '26 eu sou'; _foco = []; _alt = 0;
    amb('horeb');
    const al = [SARCA.x, 0.85, SARCA.z]; camMove(t, 51.30, 53.30, pos(al, 4, 5.0, 0.2), pos(al, 2, 4.8, 0.2), al, al, 38);
    sarca(1, 1, [51.94, 52.19, 52.62, 52.75]);
    _obj = ['sarça', [SARCA_G]]; _objMin = 0.25; _chamados = { ts: [52.19] };
  } else if (t < 55.30) {
    // ——— 27 · "diz que EU SOU te enviou".": Moisés escuta, a luz quente atrás dos ombros; em "enviou" (54,64) concorda com a cabeça, a mão no peito ———
    _cena = '27 te enviou'; _foco = ['moises']; _alt = 0.30; _prot = 'moises';
    amb('horeb'); sarca(1, 1, [53.92, 54.07, 54.64]);
    ccM(53.30, 55.30, camDois(MB, 6.0, 1.2, 36, 0.2, -0.42, 0.5), camDois(MB, 5.8, 1.2, 36, 0.2, -0.42, 0.5));
    const kn = Math.sin(Math.PI * clamp((t - 54.6) / 0.5));
    M_(...MB, { ...DESC, e: 'serenoN', look: 0.5, cabeca: 4, queixo: 0.25 * kn });
    // [r3 · 2] sem contraluz no plano dos dois (a borda reta de luz no chão, regra 140)
  } else if (t < 57.30) {
    // ——— 28 · "mesmo assim moisés tenta escapar:": câmera FIXA; Moisés dá dois passos para a ESQUERDA, para longe do fogo, olhando para trás, para a sarça ———
    _cena = '28 escapar'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1); sandaliasEm(SAND_P);
    cc(camDois([MB[0] - 0.45, MB[1]], 8.4, 1.0, 38, 0.35, -0.3, 0.6));
    const q = clamp((t - 55.9) / 1.0), x = lerp(MB[0], MB[0] - 0.9, q), anda = q > 0 && q < 1;
    M_(x, MB[1], { ...DESC, e: t < 55.75 ? 'serenoN' : 'angustia', look: 0.55, cabeca: 4, ...(anda ? passo(t, 6.0) : {}) });
  } else if (t < 60.03) {
    // ——— 29 · "'e se não acreditarem? eu nem sei falar direito',": Moisés de perto, aflito, a palma para cima perto do corpo ———
    _cena = '29 nao sei'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 57.30, 60.03, 14, 11, 3.4, 3.25, 1.35, 34, -0.04);
    const kp = ease(t, 57.6, 58.05);
    M_(...Q, { ...DESC, e: t < 57.46 ? 'sad' : fAn(57.46, 59.99), look: 0.45, cabeca: 3, ...reta(CAJ, PEDE_M, kp) });
    _falam.push('moises');
  } else if (t < 62.62) {
    // ——— 30 · "e deus dá sinais na mão dele e no cajado,": os dois no quadro; Moisés ergue a mão direita (palma para cima); os TRAÇOS de luz saem do FOGO e chegam à mão
    //      (60,5–61,25): em "mão" (61,34) a mão BRILHA; depois chegam ao cajado: em "cajado" (62,09) o cajado BRILHA (só luz: nada de doença nem serpente) ———
    _cena = '30 sinais'; _foco = ['moises']; _alt = 0.30;
    amb('horeb'); sarca(1, 1, [60.25, 60.59]); sandaliasEm(SAND_P);
    const Q = [MB[0] - 0.9, MB[1]]; cc(camDois(Q, 5.5, 1.15, 38, 0.2, -0.32, 0.45));   // [r2] Moisés mais à esquerda: a palma a ≥ 5% da sarça (S14)
    const kp = ease(t, 60.15, 60.55);
    M_(...Q, { ...DESC, e: t < 60.4 ? 'sad' : t < 61.3 ? 'perplexo' : 'surprised', look: lerp(0.5, 0.2, ease(t, 61.2, 61.5)), ...reta(PEDE_M, MAO_LUZ, kp) });
    faiscas(t, maoW('moises', 1), 60.55, 0.7, 1 - ease(t, 61.3, 61.5));
    luzMao('moises', 1, ease(t, 61.26, 61.46));   // (a luz cresce DEPOIS que os traços chegam: 60,55 + 0,7)
    const [A0, B0] = cajadoDoCartao('moises'); faiscas(t, A0.clone().lerp(B0, 0.7), 61.45, 0.5, 1 - ease(t, 62.1, 62.3), 10);
    luzCajado('moises', ease(t, 61.97, 62.2));
  } else if (t < 64.10) {
    // ——— 31 · "promete ensinar o que dizer,": Moisés de perto, a luz suave atrás dos ombros; a mão do sinal desce e ele concorda devagar ———
    _cena = '31 ensinar'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 62.62, 64.10, 4, 2, 3.6, 3.5, 1.35, 34, -0.04);
    const kp = ease(t, 62.75, 63.25), kn = Math.sin(Math.PI * clamp((t - 63.4) / 0.5));
    M_(...Q, { ...DESC, e: t < 62.95 ? 'surprised' : 'serenoN', look: 0.4, queixo: 0.22 * kn, ...reta(MAO_LUZ, CAJ, kp) });   // (a mão do sinal desce; ele concorda com a cabeça)
    contraluz('moises', 0.55);
  } else if (t < 66.18) {
    // ——— 32 · "mas quando ele pede pra mandar outra pessoa,": Moisés PEDE, triste, a palma para cima para o fogo ———
    _cena = '32 outra pessoa'; _foco = ['moises']; _alt = 0.30;
    amb('horeb'); sarca(1);
    const Q = [MB[0] - 0.9, MB[1]]; ccM(64.10, 66.18, camDois(Q, 5.7, 1.2, 36, 0.2, -0.40, 0.45), camDois(Q, 5.5, 1.2, 36, 0.2, -0.40, 0.45));   // [r2] a palma a ≥ 5% da sarça (S14)
    const kp = ease(t, 64.3, 64.75);
    M_(...Q, { ...DESC, e: t < 64.5 ? 'serenoN' : t < 64.85 ? 'sad' : fala(t, 64.85, 66.1, 'falaTriste', 'sad'), look: 0.5, cabeca: 3, ...reta(CAJ, TU_M, kp) });
    _falam.push('moises');
  } else if (t < 67.00) {
    // ——— 33 · "deus se irrita": a chama CRESCE um pouco (até 1,3×) e Moisés dá um passo para TRÁS (recua), sem susto exagerado; nada agressivo ———
    _cena = '33 irrita'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sandaliasEm(SAND_P);
    const Q = [MB[0] - 0.9, MB[1]], Qr = [Q[0] + 0.35 * U_S[0] - 0.2, Q[1] + 0.35 * U_S[1]];
    cc(camDois(Q, 6.9, 1.0, 38, 0.3, -0.24, 0.47));
    const kg = ease(t, 66.3, 66.7), q = clamp((t - 66.45) / 0.45);   // (o passo LINEAR: ≥ 0,5 m/s em todo quadro do passo)
    sarca(1, 1 + 0.3 * kg);
    M_(lerp(Q[0], Qr[0], q), lerp(Q[1], Qr[1], q), { ...DESC, e: t < 66.4 ? 'sad' : 'perplexo', look: 0.5, cabeca: 3, lean: -3 * sm(q), ...reta(TU_M, CAJ, ease(t, 66.2, 66.55)), ...(q > 0 && q < 1 ? passo(t, 7) : {}) });
    _recua = { k: 'moises', a: 66.6 };
  } else if (t < 69.00) {
    // ——— 34 · [VISÃO: moldura dourada] "e fala que arão vai falar por ele.": AARÃO ao lado de Moisés; Aarão FALA (a palma para cima para quem ouve, à direita) e Moisés,
    //      com o cajado, olha para o irmão e sorri ———
    _cena = '34 arao'; _foco = ['arao', 'moises']; _alt = 0.25; parab();
    amb('visao');
    const al = [(AR_V[0] + MO_V[0]) / 2, 0.95, (AR_V[1] + MO_V[1]) / 2]; camMove(t, 67.00, 69.00, pos(al, 4, 6.2, 0.3), pos(al, 2, 6.0, 0.3), al, al, 38);
    P_('arao', ...AR_V, { e: t < 67.4 ? 'alegre' : fala(t, 67.44, 68.62, 'falaAlegre', 'alegre'), look: 0.3, ...reta(SOLTO_O, TU_JD, ease(t, 67.3, 67.7)) });
    M_(...MO_V, { e: t < 67.4 ? 'perplexo' : 'alegre', look: -0.5, cabeca: -3 });
    _falam.push('arao');
  } else if (t < 72.25) {
    // ——— 35 · "no fim, moisés engole seco e aceita,": Moisés de perto; em "engole" (70,67) o queixo desce e sobe (engolir seco, sério); em "aceita" (71,72) concorda com a
    //      cabeça, a mão no peito e um sorriso leve ———
    _cena = '35 aceita'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 69.00, 72.25, 6, 3, 3.4, 3.25, 1.35, 34, -0.04);
    const kg = Math.sin(Math.PI * clamp((t - 70.7) / 0.5)), kn = Math.sin(Math.PI * clamp((t - 71.7) / 0.5));
    M_(...Q, { ...DESC, e: t < 69.4 ? 'alegre' : t < 71.6 ? 'angustia' : 'alegre', look: 0.35, queixo: 0.22 * kg + 0.22 * kn, bob: -0.006 * kg });
    _aceita = { k: 'moises', palavra: 71.72 };
  } else if (t < 74.55) {
    // ——— 36 · "porque quando o chamado vem desse jeito…": de longe: Moisés descalço, com o cajado, diante da sarça que arde; a câmera se afasta devagar ———
    _cena = '36 chamado'; _foco = ['moises']; _alt = 0.20;
    amb('horeb'); sarca(1, 1, [73.19]); sandaliasEm(SAND_P);
    const Q = [MB[0] - 0.9, MB[1]]; ccM(72.25, 74.55, camDois(Q, 6.0, 1.0, 38, 0.6, -0.4, 0.42), camDois(Q, 6.8, 1.0, 38, 0.7, -0.4, 0.42));
    M_(...Q, { ...DESC, e: 'alegre', look: 0.55, cabeca: 4 });
  } else {
    // ——— 37 · "não dá pra desver.": Moisés de perto, olhando o fogo, em paz e decidido; a luz quente atrás dos ombros ———
    _cena = '37 desver'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 74.55, DUR, 18, 15, 3.4, 3.25, 1.35, 34, -0.04);
    M_(...Q, { ...DESC, e: 'alegre', look: 0.5, cabeca: 4 });
    contraluz('moises', 0.6);
  }
  // [r2 · 3] a SARÇA é OBJETO-CHAVE em TODO plano em que aparece (inteira e a ≥ 5% das bordas: a AUDIT I11/K1 confere), não só nos planos dela
  brilhoSobParede();   // [r4 · 2 · regra 28] o brilho do fogo fica abaixo da aresta do paredão (a câmera do plano já está posta)
  if (!_obj && SARCA_G.visible) { const c = caixaTela([SARCA_G]); if (c && !c.atras && c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1) _obj = ['sarça', [SARCA_G]]; }
