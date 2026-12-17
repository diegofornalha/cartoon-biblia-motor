  // ——— [108] ajudantes do quadro ———
  const ORA_B = { ...ikRamo(-1, 290, 540, -1), ...ikRamo(1, 310, 540, 1), ora: true };   // mãos postas ABAIXO da ponta da barba (W13 a ≥ 3% também nos planos abertos)
  const galera = (p = {}, base = {}) => { for (const k of ['vizinha', 'fiel', 'moco']) P_(k, ...RG[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'galera', ks: ['vizinha', 'fiel', 'moco'], n: 3, cabecas: true }; };
  // Paulo ESCREVENDO: a mão direita sobre a folha, em traços curtos (o alvo anda na folha; nada de letra: a folha fica em branco), a PENA na mão
  const escreveW = (tt, vel = 6) => V3(PERG.position.x + 0.11 + 0.04 * Math.sin(tt * vel), ESCR_H + 0.05, PERG.position.z + 0.012 * Math.cos(tt * vel * 1.7));
  const escrevePose = (tt, vel) => ({ ...SOLTO_O, ...maoNoB('paulo', 1, escreveW(tt, vel)) });
  const penaNaMao = () => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, yawDe(PENA), -0.45); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const penaPousada = () => { PENA.visible = true; PENA.position.set(PERG.position.x + 0.26, ESCR_H + 0.012, PERG.position.z + 0.07); PENA.rotation.set(0, 0.4, Math.PI / 2); PENA.updateMatrixWorld(true); };
  const lamparina = () => { if (CHAMA2.visible) { const F = chamaW2(); glow(F.x, F.y, F.z - 0.05, 0.42, 0.75); } };
  const ceuTemp = (x, k = 1, chuva = 1, y = 12) => tempestade(V3(x, y, -22), t, 0.9 * k, chuva);
  const FALA_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };   // Paulo fala com a palma ESQUERDA para cima (a escrivaninha fica do lado direito: nada atrás do tampo)
  poe('paulo', ...PQ);

  if (t < 1.26) {
    // ——— 01 · "Paulo tá ali escrevendo": a casa à noite; PAULO de pé, ao lado da escrivaninha alta, ESCREVE na folha em branco, os olhos nela ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    const al = [PQ[0] + 0.25, 1.2, PQ[1]];
    camMove(t, 0, 1.26, pos(al, 12, 5.0, 0.35), pos(al, 10, 4.85, 0.35), al, al, 36);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 6) }); penaNaMao();
  } else if (t < 4.62) {
    // ——— 02 · "pros cristãos de Roma, e a galera tá vivendo essa fé": a rua de Roma; os TRÊS (a vizinha, o fiel e o moço) lado a lado; em "fé" (3,92) as mãos se juntam
    //      em oração (por dentro: regras 4/82) e o rosto se ergue um pouco ———
    _cena = '02 galera'; _foco = ['vizinha', 'fiel', 'moco']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.0, 0.5];
    camMove(t, 1.26, 4.62, pos(al, 0, 8.5, 0.6), pos(al, 0, 8.2, 0.6), al, al, 40);
    const ko = ease(t, 3.55, 4.05);
    galera({}, { look: 0, ergue: 0.2 * ko, ...conchaDe(SOLTO_O, ko, ORA_B), ...(ko > 0.5 ? { ora: true } : {}) });
  } else if (t < 6.94) {
    // ——— 03 · "no meio de pressão e medo real": mais perto; a NUVEM de tempestade entra pela direita sobre os telhados em "pressão" (4,96), a luz esfria e, em "medo"
    //      (5,64), eles erguem o rosto para o céu com medo (sem gritar), as mãos ainda em oração ———
    _cena = '03 pressao'; _foco = ['vizinha', 'fiel', 'moco']; _alt = 0.25; _fora = true;
    const kn = ease(t, 4.75, 5.95); amb('roma', 'romaN', kn);
    const al = [AX, 1.6, 0.5];
    camMove(t, 4.62, 6.94, pos(al, -4, 7.7, -0.5), pos(al, -3, 7.5, -0.5), al, al, 40);
    ceuTemp(AX + lerp(34, 6, ease(t, 4.7, 5.6)), 1, 1);
    const km = ease(t, 5.45, 5.75);
    galera({}, { e: km > 0.5 ? 'medo' : 'serenoN', ergue: 0.2 + 0.15 * ease(t, 5.6, 5.95), ...ORA_B });
  } else if (t < 9.00) {
    // ——— 04 · "aí ele solta, bem na lata:": Paulo de perto; ele escreve, para em "solta" (7,36): a pena fica na folha, ele ergue o rosto e fala com a palma para cima ———
    _cena = '04 solta'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    closeA(PQ, 6.94, 9.0, 8, 6, 3.05, 2.9, 1.3);
    const kf = ease(t, 7.3, 7.75), A = escrevePose(Math.min(t, 7.3), 6);
    P_('paulo', ...PQ, { e: t < 7.4 ? 'serenoN' : fC(7.5, 8.95), look: lerp(0.45, 0, kf), queixo: 0.3 * (1 - kf), ...A, ...umBraco(A, reta(SOLTO_O, FALA_E, kf), -1), armR: reta(A, SOLTO_O, kf).armR, bendR: reta(A, SOLTO_O, kf).bendR, ...(kf > 0.5 ? { concha: 'e' } : {}) });
    if (t > 7.5) _falam.push('paulo');
    if (kf < 0.05) penaNaMao(); else penaPousada();
  } else if (t < 11.80) {
    // ——— 05 · "'quem é que vai separar a gente do amor de Cristo?'": o FIEL na estrada; ele olha para um lado e para o outro (quem?), e em "amor" (10,56) uma LUZ quente
    //      cresce ATRÁS dele (Cristo só como luz) e a mão DEITA no peito ———
    _cena = '05 separar'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('estrada');
    const al = [FE[0], 1.0, FE[1]];
    camMove(t, 9.0, 11.8, pos(al, -6, 6.2, 0.35), pos(al, -5, 5.9, 0.35), al, al, 36);
    const lk = t > 9.3 && t < 10.3 ? 0.45 * Math.sin((t - 9.3) * Math.PI * 2) : 0;
    P_('fiel', ...FE, { e: t < 10.45 ? 'perplexo' : 'serenoN', look: lk, ...peitoF(lin(t, 10.45, 0.45)) });
    luzAtras('fiel', ease(t, 10.4, 11.1));
  } else if (t < 13.08) {
    // ——— 06 · "e já vem listando:": Paulo do outro lado, mais aberto; pega a pena de novo e ESCREVE, mais rápido (a lista) ———
    _cena = '06 listando'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    const al = [PQ[0] + 0.25, 1.2, PQ[1]];
    camMove(t, 11.8, 13.08, pos(al, -10, 5.1, 0.4), pos(al, -9, 4.95, 0.4), al, al, 36);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 9) }); penaNaMao();
  } else if (t < 14.84) {
    // ——— 07 · "tribulação, angústia,": a estrada; a TEMPESTADE chega por trás em "tribulação" (13,12) e a luz esfria; em "angústia" (14,16) a mão APERTA o peito e a
    //      cabeça baixa (sem dor exagerada) ———
    _cena = '07 tribulacao'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    const kn = ease(t, 13.1, 14.0); amb('estrada', 'estradaN', kn);
    const al = [FE[0], 1.0, FE[1]];
    camMove(t, 13.08, 14.84, pos(al, 10, 5.9, 0.55), pos(al, 9, 5.7, 0.55), al, al, 38);
    ceuTemp(FE[0] + lerp(-34, -3, ease(t, 13.08, 13.8)), 1, 1, 8);
    const kp = ease(t, 14.05, 14.35) * (1 - ease(t, 14.5, 14.8));
    P_('fiel', ...FE, { e: t < 13.4 ? 'serenoN' : 'sad', queixo: 0.3 * ease(t, 14.1, 14.4), ...gesto(PEITO_B, kp) });
  } else if (t < 15.86) {
    // ——— 08 · "perseguição,": o MOÇO anda cansado pela estrada (câmera FIXA) e a nuvem de tempestade vem atrás dele; ele olha para trás ———
    _cena = '08 perseguicao'; _foco = ['moco']; _alt = 0.25; _fora = true;
    amb('estradaN');
    const al = [FE[0] + 0.45, 1.0, FE[1]];
    camAt(pos(al, 0, 7.2, 0.5), al, 38);
    const x = lerp(FE[0] - 0.15, FE[0] + 1.0, clamp((t - 14.84) / 1.02));
    ceuTemp(x - 5.5, 1, 1, 8);
    P_('moco', x, FE[1], { e: 'abatido', look: t > 15.1 && t < 15.6 ? -0.55 : 0, lean: 4, ...passo(t, 6.8) });
  } else if (t < 17.22) {
    // ——— 09 · "fome, nudez,": a VIZINHA olha a TIGELA VAZIA na mão em "fome" (15,88); ao lado, o POBRE de roupa simples remendada esfrega as mãos de FRIO em "nudez" (16,48) ———
    _cena = '09 fome nudez'; _foco = ['vizinha', 'pobre']; _alt = 0.25; _fora = true;
    amb('estradaN');
    const al = [(FE[0] + PB[0]) / 2, 0.95, FE[1]];
    camAt(pos(al, 0, 5.4, 0.45), al, 38);
    poe('vizinha', ...FE);
    P_('vizinha', ...FE, { e: 'sad', queixo: 0.35, look: 0.2, ...SOLTO_O, ...ikBaixo(-1, 205, 690), concha: 'e' });
    tigelaNaMao('vizinha', -1); _tigela = { k: 'vizinha' }; _obj = ['tigela vazia', [TIG]]; _objMin = 0.04;
    const kf = ease(t, 16.3, 16.6);
    P_('pobre', ...PB, { e: 'sad', queixo: 0.2, ...gesto(FRIO(t), kf), ...(kf > 0.5 ? { ora: true } : {}), nega: kf > 0.5 ? 2 * Math.sin(t * 40) : 0 });
  } else if (t < 18.04) {
    // ——— 10 · "perigo,": o FIEL na BEIRADA estreita do penhasco, o vale lá embaixo; ele olha para baixo, com medo ———
    _cena = '10 perigo'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [FP[0], 0.9, FP[1]];
    camMove(t, 17.22, 18.04, [PH + 8.0, 2.2, 3.6], [PH + 7.8, 2.2, 3.5], al, al, 34);
    P_('fiel', ...FP, { e: 'medo', queixo: 0.35, look: 0.25 });
  } else if (t < 19.08) {
    // ——— 11 · "espada…": a MURALHA alta e o PORTÃO FECHADO (sem arma: o muro que barra); o MOÇO chega andando, para diante dele e baixa a cabeça ———
    _cena = '11 espada'; _foco = ['moco']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [MW + 0.5, 1.6, FM[1] - 1.0];
    camAt(pos(al, 10, 8.0, -0.2), al, 42);
    const k = clamp((t - 18.04) / 0.62), x = lerp(MW + 1.6, MW + 1.0, k);
    P_('moco', x, FM[1], { e: 'abatido', look: -0.5, queixo: 0.3 * ease(t, 18.7, 19.0), ...(k < 1 ? passo(t, 6.6) : {}) });
  } else if (t < 21.72) {
    // ——— 12 · "tipo assim, tudo que dá pra quebrar alguém.": câmera ALTA (≥ 35°); o FIEL, cansado, CAI DE JOELHOS devagar em "quebrar" (20,64): as solas à vista ———
    _cena = '12 quebrar'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('estradaN');
    const al = [FE[0], 0.8, FE[1]];
    camMove(t, 19.08, 21.72, cAng(al, -20, 4.6, 40), cAng(al, -18, 4.4, 40), al, al, 36);
    const kj = ease(t, 20.5, 21.05);
    P_('fiel', ...FE, { e: 'abatido', ajoelhado: kj, solas: kj > 0.4, queixo: 0.3 * ease(t, 20.9, 21.3) });
  } else if (t < 24.90) {
    // ——— 13 · "e ele mesmo responde como quem não tá nem negociando:": Paulo de perto, calmo e seguro; em "não tá nem negociando" balança a cabeça (sem raiva) ———
    _cena = '13 responde'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada();
    closeA(PQ, 21.72, 24.9, -8, -6, 3.0, 2.85, 1.3);
    const ng = t > 23.3 && t < 24.6 ? 7 * Math.sin((t - 23.3) * 9.7) : 0;
    P_('paulo', ...PQ, { e: fC(22.0, 24.85), look: 0, nega: ng }); _falam.push('paulo');
  } else if (t < 26.94) {
    // ——— 14 · "'vai ser isso? sério?'": Paulo mais perto, as sobrancelhas ERGUIDAS de quem não acredita, a palma para cima em "isso" ———
    _cena = '14 serio'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada();
    closeA(PQ, 24.9, 26.94, 14, 12, 3.65, 3.55, 1.3);
    P_('paulo', ...PQ, { e: t < 25.0 ? 'calmo' : fQ(25.1, 26.85), look: 0, ...vai(FALA_E, ease(t, 25.2, 25.6)) }); _falam.push('paulo');
  } else if (t < 31.22) {
    // ——— 15 · "porque, pera, ele não finge que não dói; ele só vira e manda:": Paulo; a palma volta, a mão DEITA no peito (abaixo da barba) e o rosto fica triste em
    //      "dói" (29,04); em "vira" (30,0) ele vira o rosto para nós, firme e calmo (sem raiva) ———
    _cena = '15 doi'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada();
    closeA(PQ, 26.94, 31.22, 4, 0, 3.0, 2.8, 1.3);
    const kd = ease(t, 27.1, 27.5), kp = ease(t, 28.2, 28.65);
    const Pl = t < 28.2 ? reta(FALA_E, SOLTO_O, kd) : gesto(PEITO_F, kp), Pr = SOLTO_O;
    const lk = t < 29.9 ? 0.35 : lerp(0.35, 0, ease(t, 29.95, 30.3));
    P_('paulo', ...PQ, { e: t < 28.9 ? fQ(27.0, 28.0) : t < 30.0 ? fala(t, 29.0, 29.5, 'falaTriste', 'sad') : fC(30.6, 31.2), look: lk, cabeca: 4 * (lk / 0.35), queixo: 0.2 * ease(t, 28.9, 29.2) * (1 - ease(t, 29.95, 30.3)),
      armL: Pl.armL, bendL: Pl.bendL, armR: Pr.armR, bendR: Pr.bendR, ...(kd < 0.5 ? { concha: 'e' } : {}) }); _falam.push('paulo');
  } else if (t < 33.30) {
    // ——— 16 · "'mesmo com tudo isso, a gente é…": câmera ALTA; o fiel de joelhos; em "mesmo" (31,24) a tempestade SAI do quadro e a luz volta; ele ergue a cabeça e
    //      LEVANTA (32,3–32,85): o topo da cabeça sobe ≥ 15% da tela ———
    _cena = '16 levanta'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    const kc = ease(t, 31.3, 32.3); amb('estradaN', 'estrada', kc);
    const al = [FE[0], 0.85, FE[1]];
    camAt(cAng(al, 18, 4.0, 38), al, 34);
    const kj = 1 - ease(t, 32.3, 32.85);
    P_('fiel', ...FE, { e: t < 31.7 ? 'abatido' : 'serenoN', ajoelhado: kj, solas: kj > 0.4, queixo: 0.3 * (1 - ease(t, 31.6, 32.0)), ergue: 0.25 * ease(t, 32.7, 33.1) });
    _levantaF = { k: 'fiel', a: 31.3, b: 33.25 };
  } else if (t < 34.70) {
    // ——— 17 · "mais que vencedor…": o MOMENTO-TÍTULO, de perto (≥ 40%); de pé, o ROSTO ERGUIDO e o BRILHO cresce atrás do peito em "vencedor" (33,68) ———
    _cena = '17 vencedor'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('estrada');
    closeA(FE, 33.3, 34.7, -8, -6, 2.9, 2.75, 1.35);
    const kb = ease(t, 33.4, 34.0);
    P_('fiel', ...FE, { e: t < 33.5 ? 'serenoN' : 'alegre', ergue: 0.25 + 0.1 * ease(t, 33.4, 33.7) });
    brilha('fiel', kb); luzAtras('fiel', kb); _vencedor = { k: 'fiel', desde: 33.9 };
  } else if (t < 37.34) {
    // ——— 18 · "mas por meio daquele que amou a gente.": mais aberto; a COLUNA de luz desce de fora do quadro até ele (Cristo só como luz) e em "amou" (36,0) a mão DEITA
    //      no peito ———
    _cena = '18 amou'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('estrada', 'estradaN', 0.4);   // tarde: o mesmo lugar um pouco mais calmo (o corte para a casa de Paulo não salta > 30 de brilho)
    const al = [FE[0], 1.0, FE[1]];
    camMove(t, 34.7, 37.34, pos(al, 8, 7.0, 0.6), pos(al, 6, 6.8, 0.6), al, al, 38);
    P_('fiel', ...FE, { e: 'alegre', ergue: 0.35 * (1 - ease(t, 35.6, 36.0)), ...peitoF(lin(t, 35.75, 0.45)) });
    colunaSobre('fiel', ease(t, 34.8, 35.6)); brilha('fiel', 1); luzAtras('fiel', 1);
  } else if (t < 39.38) {
    // ——— 19 · "aí ele fecha a porta de vez:": Paulo, a mão no rolo da direita, FECHA o pergaminho em "fecha" (37,76–38,4): os rolos se encontram; em "vez" (38,56) ele
    //      acena com a cabeça, decidido, e a mão volta ———
    _cena = '19 fecha'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    const al = [PQ[0] + 0.25, 1.2, PQ[1]];
    camMove(t, 37.34, 39.38, pos(al, 14, 4.9, 0.4), pos(al, 13, 4.75, 0.4), al, al, 36);
    const ka = ease(t, 37.76, 38.4); pergaminho(1 - 0.87 * ka);
    const Rw = roloD().add(V3(0, 0.05, 0)), ki = ease(t, 37.4, 37.7), ko = ease(t, 38.7, 39.2);
    const NO = { ...SOLTO_O, ...maoNoB('paulo', 1, Rw) }, P1 = reta(SOLTO_O, NO, ki), P2 = reta(NO, SOLTO_O, ko);
    const ac = t > 38.5 && t < 38.95 ? 9 * Math.sin(Math.PI * (t - 38.5) / 0.45) : 0;
    P_('paulo', ...PQ, { e: 'calmo', look: 0.4 * (1 - ko), queixo: 0.25 * ki * (1 - ko), aceno: ac, ...(t < 38.7 ? P1 : P2) });
    penaPousada();
    if (t >= 37.7 && t < 38.7) segura('rolo', 'paulo', 1, maoW('paulo', 1), '#e8d4a4');
    _fechaRolo = { ativo: t >= 37.7 && t < 38.7, P: Rw };
  } else if (t < 40.82) {
    // ——— 20 · "'eu tenho certeza:": Paulo de perto; a mão DEITA no peito (abaixo da barba), o rosto se abre num sorriso tranquilo e ele acena em "certeza" ———
    _cena = '20 certeza'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada(); pergaminho(0.13);
    closeA(PQ, 39.38, 40.82, -10, -8, 3.2, 3.1, 1.32);
    const ac = t > 40.0 && t < 40.5 ? 7 * Math.sin(Math.PI * (t - 40.0) / 0.5) : 0;
    P_('paulo', ...PQ, { e: t < 39.75 ? fC(39.4, 39.75) : 'alegre', aceno: ac, ...peitoF(lin(t, 39.45, 0.45)) }); if (t < 39.75) _falam.push('paulo');
  } else if (t < 42.22) {
    // ——— 21 · "nem morte nem vida,": INSERT na escrivaninha (ninguém no quadro): em "morte" (41,04) a CHAMA da lamparina se apaga e a LUZ CONTINUA em volta; em "vida"
    //      (41,76) o BROTO do vasinho CRESCE ———
    _cena = '21 morte vida'; _foco = []; _alt = 0; _fora = false; _insert = true;
    amb('paulo'); casaLuz(); pergaminho(0.13); penaPousada();
    const al = [ESCR.x + 0.17, ESCR_H + 0.13, ESCR.z - 0.13];
    camMove(t, 40.82, 42.22, pos(al, 0, 1.5, 0.25), pos(al, 0, 1.8, 0.3), al, al, 34);
    const kc = ease(t, 41.0, 41.4); CHAMA2.scale.setScalar(Math.max(0.001, 1 - kc)); CHAMA2.visible = kc < 0.999;
    const F = LAMPA2.localToWorld(V3(0.1, 0.12, 0)); glow(F.x, F.y, F.z - 0.06, 0.42, 0.75 * (1 - kc)); glow(F.x, F.y + 0.02, F.z - 0.08, 0.6, 0.45); glow(F.x - 0.05, F.y + 0.04, F.z - 0.1, 0.5, 0.6 * kc);   // a luz que CONTINUA (mais forte quando a chama some: lê sem som)
    const kb = ease(t, 41.7, 42.15); BROTO2.scale.setScalar(1 + 0.9 * kb);
    _vela = { kc, luz: 0.45 + 0.6 * kc }; _obj = ['lamparina e broto', [LAMPA2, BROTO2]]; _objMin = 0.10;
    if (t > 41.76) _transf = { nome: 'broto', objs: [BROTO2], P0: BROTO2.localToWorld(V3(0, 0.1, 0)), P: BROTO2.localToWorld(V3(0, 0.1, 0)), naPalavra: false, fim: false };
  } else if (t < 43.06) {
    // ——— 22 · "nem anjos": o fiel na estrada, a LUZ em volta dele; dois ANJOS de luz (sem rosto) aos lados, um pouco atrás: nada o separa ———
    _cena = '22 anjos'; _foco = ['fiel', 'anjo1', 'anjo2']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [FE[0], 1.0, FE[1] - 0.3];
    camAt(pos(al, 0, 7.6, 0.5), al, 38);
    P_('fiel', ...FE, { e: 'serenoN', ergue: 0.15 }); luzAtras('fiel', 1);
    P_('anjo1', FE[0] - 1.05, FE[1] - 0.9, { ...SOLTO_O, semOrelhas: true }); P_('anjo2', FE[0] + 1.05, FE[1] - 0.9, { ...SOLTO_O, semOrelhas: true });
    for (const k2 of ['anjo1', 'anjo2']) glowPeito(k2, 0.22, 1.0, 560);
    _luzEmVolta = { k: 'fiel' };
  } else if (t < 44.12) {
    // ——— 23 · "nem poderes,": a MURALHA alta com as torres atrás dele (vista de baixo); ele fica de pé, calmo, a luz em volta ———
    _cena = '23 poderes'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('estrada');
    const al = [FM[0], 1.5, FM[1]];
    camMove(t, 43.06, 44.12, pos(al, -10, 4.6, -0.55), pos(al, -9, 4.45, -0.55), al, al, 42);
    P_('fiel', ...FM, { e: 'serenoN', ergue: 0.15 }); luzAtras('fiel', 1);
    _luzEmVolta = { k: 'fiel' };
  } else if (t < 46.16) {
    // ——— 24 · "nem o presente nem o futuro…": câmera FIXA; ele ANDA pela estrada para a direita (o caminho adiante), com a luz junto dele ———
    _cena = '24 futuro'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [FE[0] + 0.6, 1.0, FE[1]];
    camAt(pos(al, 0, 6.7, 0.45), al, 38);
    const k = clamp((t - 44.3) / 1.65), x = lerp(FE[0] - 0.2, FE[0] + 1.4, k);
    P_('fiel', x, FE[1], { e: 'serenoN', ergue: 0.15, ...(k > 0 && k < 1 ? passo(t, 6.8) : {}) }); luzAtras('fiel', 1);
    _luzEmVolta = { k: 'fiel' };
  } else if (t < 47.98) {
    // ——— 25 · "nem altura nem profundidade,": o penhasco; a câmera olha a PAREDE alta em "altura" (46,24) e desce sobre o VALE fundo em "profundidade" (47,08); ele
    //      na beirada, calmo, a luz em volta ———
    _cena = '25 altura'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al0 = [FP[0], 1.7, FP[1]], al1 = [FP[0], 0.7, FP[1]], k = ease(t, 46.75, 47.45), C0 = cAng(al0, -18, 5.6, -8), C1 = [PH - 7.6, 4.2, 3.8];
    camAt(C0.map((v, i) => lerp(v, C1[i], k)), al0.map((v, i) => lerp(v, al1[i], k)), lerp(42, 34, k));
    P_('fiel', ...FP, { e: 'serenoN', ergue: 0.15 }); luzAtras('fiel', 1);
    _luzEmVolta = { k: 'fiel' };
  } else if (t < 50.20) {
    // ——— 26 · "nem qualquer criatura — nada": a estrada; a TEMPESTADE passa por trás dele, da esquerda para a direita, e SAI do quadro; a luz fica em volta dele ———
    _cena = '26 nada'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [FE[0], 1.0, FE[1]];
    camAt(pos(al, -8, 5.0, 0.6), al, 38);
    ceuTemp(FE[0] + lerp(-36, 36, ease(t, 48.0, 50.1)), 1, 1, 9.2);
    P_('fiel', ...FE, { e: 'serenoN', ergue: 0.15 }); luzAtras('fiel', 1);
    _luzEmVolta = { k: 'fiel' };
  } else if (t < 53.50) {
    // ——— 27 · "separa do amor de Deus, que tá em Cristo Jesus.": de perto (≥ 40%); a mão DEITA no peito, a LUZ atrás dele e um PULSO redondo atrás do peito em
    //      "amor" (50,88) e em "Cristo" (52,12); ele sorri ———
    _cena = '27 amor'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('estrada');
    closeA(FE, 50.2, 53.5, 6, 4, 3.1, 2.95, 1.35);
    P_('fiel', ...FE, { e: t < 50.95 ? 'serenoN' : 'alegre', ergue: 0.15 + 0.15 * ease(t, 51.2, 51.6), ...peitoF(lin(t, 50.4, 0.45)) });
    luzAtras('fiel', 1); pulsos('fiel', t, [50.85, 52.1]);
    _luzEmVolta = { k: 'fiel' };
  } else if (t < 57.18) {
    // ——— 28 · "e fica essa sensação quieta de segurança no peito,": do outro lado, a mão continua no peito; um PULSO redondo atrás do peito em "peito" (56,32) ———
    _cena = '28 seguranca'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('estrada');
    closeA(FE, 53.5, 57.18, -16, -14, 4.6, 4.4, 1.3);
    P_('fiel', ...FE, { e: 'alegre', ergue: 0.3, ...PEITO_F });
    luzAtras('fiel', 1); pulsos('fiel', t, [54.2, 56.3]);
    _luzEmVolta = { k: 'fiel' };
  } else {
    // ——— 29 · "como se o amor fosse a única coisa que não desaba.": aberto; o MURINHO velho ao lado; a mão desce do peito; em "desaba" (59,52) as pedras de cima CAEM
    //      para fora, longe dele, e ele continua de pé na luz ———
    _cena = '29 desaba'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [MX + 0.9, 0.95, 0.0];
    camMove(t, 57.18, DUR, pos(al, 0, 7.8, 0.6), pos(al, 0, 7.6, 0.6), al, al, 42);
    pedrasMurinho(t, 59.5); _murinho = { t0: 59.5 };
    P_('fiel', MX - 0.1, FE[1], { e: 'alegre', ergue: 0.3, ...gesto(PEITO_B, 1 - ease(t, 57.5, 58.1)) });   // na tela menor (30%) a mão deita um pouco mais baixa: ≥ 3% da barba (W13)
    luzAtras('fiel', 1);
    _luzEmVolta = { k: 'fiel' };
  }
  // cenário sólido a 200 m ATRÁS da câmera (outro lugar do mundo) não entra na conta de 'primeiro plano': fora do quadro, apagado (puro no tempo: só depende da câmera deste quadro)
  for (const o of OBST) if (o.o === 'murinho' || o.o === 'beirada') o.m.visible = Math.abs(cam.position.x - o.m.position.x) < 60;
