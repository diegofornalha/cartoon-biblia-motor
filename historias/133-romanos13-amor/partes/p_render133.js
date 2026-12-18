  // ——— [133] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  // a PENA na mão de Paulo indo para o tinteiro (a de 128: o giro da ponta da escrita ao do tinteiro; a pena só sai da mão quando a mão chega ao tinteiro)
  const penaMao = kr => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, lerp(yawDe(PENA), 0, kr), lerp(-0.45, -0.3, kr)); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const TINT_PEGA = V3(TINT.x, ESCR_H + 0.012 + 0.06, TINT.z);
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');   // [133 rev 1] o ancião pergunta PERPLEXO (sobrancelhas erguidas e simétricas, a boca falaN): o 'confuso' torto lia malícia   // [129 r2 → 133] a fala de Paulo: olhos do serenoN, boca falaN
  const alP = [PQ[0] + 0.25, 1.2, PQ[1]];                    // o alvo das câmeras de Paulo (entre ele e a escrivaninha)
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta)
  // a GALERA de Roma (os quatro de 128, RG4) — em todo plano da rua onde estão juntos
  const galera133 = (p = {}, base = {}) => { for (const k of GALERA4) P_(k, ...RG4[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'galera', ks: GALERA4, n: 4, cabecas: true }; _galera4 = true; };
  // o olhar do ancião no 08 (para o contraplano do 09: E2 confere com este mesmo valor, sem depender de quadros anteriores — regra 198)
  // a MÃO NO OMBRO de 091/088 (aprovada): o braço gira do solto até o OMBRO DESENHADO do outro (OMBRO_DES, regra 188), o cotovelo baixo; a T1 herdada confere (≤ 3%, v ≤ 490)
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const OD = OMBRO_DES[sd > 0 ? 0 : 1], P = poseCartao(outro, OD[0] + sd * 22, OD[1] - 4).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    // [133] o caminho da mão é pelo ALVO (regra 5): primeiro sobe junto do PRÓPRIO corpo (u 300 ∓ 175, v 585: à frente do quadril, o cotovelo baixo) e só depois vai ao ombro do outro — girando os ângulos
    //   ela passava esticada à altura da mão do outro (7,5% da largura: "de mãos dadas", regra 121)
    const s0 = bracoPos(SOLTO_O, sd).mao, mid = [300 + sd * 150, 535], k1 = sm(clamp(k / 0.45)), k2 = sm(clamp((k - 0.45) / 0.55));
    const uu = k < 0.45 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], u, k2), vv = k < 0.45 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], v + pat, k2);
    const D = k >= 1 ? alvo : { ...SOLTO_O, ...ikBaixo(sd, uu, vv) }; if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  const lookP1 = tt => tt < 17.25 ? -0.4 : lerp(-0.4, 0.45, ease(tt, 17.25, 17.65));

  if (t < 3.26) {
    // ——— 01 · "Paulo tá ali escrevendo pros romanos, tipo, com a cabeça a mil,": a casa à noite, de LONGE e pela esquerda (a câmera se aproxima devagar); PAULO escreve
    //      de pé na folha em branco; em "cabeça a mil" (2,46) a mão PARA sobre a folha e o rosto se ergue e olha para o lado, pensando ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 0, 3.26, pos(alP, -26, 5.9, 0.55), pos(alP, -21, 5.2, 0.45), alP, alP, 38);
    const kp = ease(t, 2.3, 2.75);
    const W0 = escrevePose(Math.min(t, 2.3), 6);
    P_('paulo', ...PQ, { e: 'serenoN', look: lerp(0.45, -0.45, kp), queixo: 0.3 * (1 - kp), ergue: 0.18 * kp, cabeca: -3 * kp, ...W0 });
    penaNaMao();
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 6.15) {
    // ——— 02 · "tentando alinhar a vida da galera sem virar sermão chato.": a RUA de Roma, um pouco do alto e pela direita; os QUATRO conversam dois a dois (os rostos
    //      virados um para o outro); em "sermão chato" (5,23) sorriem e a vizinha acena com a cabeça ———
    _cena = '02 galera'; _foco = [...GALERA4]; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.0, 0.5];
    camMove(t, 3.26, 6.15, pos(al, 1, 9.1, 0.6), pos(al, -2, 8.7, 0.6), al, al, 40);
    const ks = ease(t, 5.1, 5.5), ac = pulsoAc(t, [5.45]);
    galera133({ pobre: { look: 0.4 }, vizinha: { look: -0.4, aceno: ac }, fiel: { look: 0.4 }, moco: { look: -0.4 } }, { e: ks < 0.5 ? 'serenoN' : 'alegre' });
  } else if (t < 7.5) {
    // ——— 03 · "aí ele chega e manda:": Paulo pela DIREITA (a escrivaninha na frente dele, de lado); a pena para sobre a folha, o rosto sai dela e vem para nós em "chega"
    //      (6,59) e a palma ESQUERDA se abre para cima, para quem ouve, em "manda" (7,01) ———
    _cena = '03 manda'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 6.15, 7.5, pos(alP, 24, 4.1, 0.1), pos(alP, 21, 3.9, 0.1), alP, alP, 40);   // [rev 2] fov 36 → 40: o vasinho da escrivaninha INTEIRO (a K5 estendida acusou o corte pela direita)
    const ku = ease(t, 6.45, 6.9), kp = ease(t, 6.95, 7.4);
    const W0 = escrevePose(2.3, 6);
    P_('paulo', ...PQ, { e: 'serenoN', look: -0.45 * (1 - ku), ergue: lerp(0.18, 0.1, ku), cabeca: -3 * (1 - ku), ...W0, armL: vai(FALA_E, kp).armL, bendL: vai(FALA_E, kp).bendL, ...(kp > 0.85 ? { concha: 'e' } : {}) });   // (a concha só abre com a mão já à altura do peito: no caminho ela passa pelo quadril — D2)
    penaNaMao();
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 9.35) {
    // ——— 04 · "'não fica devendo nada pra ninguém…": a RUA de Roma; o MOÇO DEVOLVE ao FIEL a bolsa que pegou emprestada: as mãos se encontram no meio e a bolsa troca de
    //      dono em "nada" (8,5); o fiel recebe na palma, os dois sorriem e acenam com a cabeça em "ninguém" (8,97): conta acertada, em paz ———
    _cena = '04 devolve'; _foco = ['fiel', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(PAR_B.fiel[0] + PAR_B.moco[0]) / 2, 1.05, 0.5];
    camMove(t, 7.5, 9.35, pos(al, -6, 5.1, 0.3), pos(al, -4, 4.95, 0.3), al, al, 36);   // [rev 1] mais perto: a bolsa com ≥ 10% da altura e as moedas com ≥ 3% da largura (K6)
    poe('moco', ...PAR_B.moco); poe('fiel', ...PAR_B.fiel);
    const M = V3(al[0], (1000 - 548) * 0.002 * cards.moco.m.scale.x, 0.5);
    const E = entrega133(t, 'moco', -1, 'fiel', 1, M, BOL_T0, BOL_TP), ac = pulsoAc(t, [8.95]);
    P_('moco', ...PAR_B.moco, { e: t < 8.65 ? 'serenoN' : 'alegre', look: -0.35, aceno: ac, ...SOLTO_O, ...E.a, segura: t < BOL_TP });
    P_('fiel', ...PAR_B.fiel, { e: t < 8.65 ? 'serenoN' : 'alegre', look: 0.35, aceno: ac, ...SOLTO_O, ...E.b, segura: t >= BOL_TP });
    const dono = poeObj(BOLSA, BOLSA_GRIP, 'bolsa', COR_BOLSA, t, 'moco', -1, 'fiel', 1, BOL_TP, L);
    if (t >= BOL_T0 && t < BOL_TP + 0.3) { const offB = BOLSA.m.position.clone().sub(ptAdereco(BOLSA, ...BOLSA_GRIP)); _dar = { nome: 'bolsa', obj: BOLSA.m, destino: naFrente(M, ['moco', 'fiel']).add(offB), palavra: BOL_TP, desde: BOL_T0 + 0.05, dono, recebe: 'fiel', alt: altObj133(BOLSA) }; }
    _bolsaReg = { dono }; _borda5.push(['a bolsa', [BOLSA.m]]);
    _grupo = { nome: 'acerto', ks: ['fiel', 'moco'], n: 2, cabecas: true };
  } else if (t < 10.72) {
    // ——— 05 · "só amor, tá?": noutro trecho da rua, a VIZINHA REPARTE o pão com o POBRE (o pão de 128, aqui da esquerda para a direita): o pão troca de dono em "amor" (9,95)
    //      e ele o recolhe na palma ao lado do corpo; os dois sorriem ———
    _cena = '05 amor'; _foco = ['vizinha', 'pobre']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(PAR_P.vizinha[0] + PAR_P.pobre[0]) / 2, 1.05, 0.5];
    camMove(t, 9.35, 10.72, pos(al, 2, 5.3, 0.4), pos(al, 0, 5.15, 0.4), al, al, 36);
    poe('vizinha', ...PAR_P.vizinha); poe('pobre', ...PAR_P.pobre);
    const M = V3(al[0], (1000 - 548) * 0.002 * cards.vizinha.m.scale.x, 0.5);
    const E = entrega133(t, 'vizinha', 1, 'pobre', -1, M, PAO_T0b, PAO_TPb);
    P_('vizinha', ...PAR_P.vizinha, { e: 'alegre', look: 0.35, ...SOLTO_O, ...E.a, segura: t < PAO_TPb });
    P_('pobre', ...PAR_P.pobre, { e: t < 10.1 ? 'serenoN' : 'alegre', look: -0.35, ...SOLTO_O, ...E.b, segura: t >= PAO_TPb });
    const dono = poeObj(PAO12, PAO12_GRIP, 'pão', COR_PAO, t, 'vizinha', 1, 'pobre', -1, PAO_TPb, L);
    if (t >= PAO_T0b && t < PAO_TPb + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, ['vizinha', 'pobre']).add(offB), palavra: PAO_TPb, desde: PAO_T0b + 0.05, dono, recebe: 'pobre', alt: altPao }; }
    _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]);
    _grupo = { nome: 'partilha', ks: ['vizinha', 'pobre'], n: 2, cabecas: true };
  } else if (t < 13.9) {
    // ——— 06 · "e ele continua, bem direto: 'porque quem ama o próximo,": Paulo do ALTO e pela direita, ESCREVENDO de novo ("continua"); em "direto" (12,24) leva a pena ao
    //      tinteiro (12,3–12,75), ergue o rosto para nós e acena firme (sem raiva) em "ama" (13,02), falando ———
    _cena = '06 continua'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 10.72, 13.9, cAng(alP, 17, 5.0, 20), cAng(alP, 15, 4.7, 20), alP, alP, 38);
    const kt = ease(t, 12.3, 12.75), kb = ease(t, 12.8, 13.25), ku = ease(t, 12.55, 13.0), ac = pulsoAc(t, [13.05], 6, 0.45);
    const W0 = escrevePose(Math.min(t, 12.3), 6), NO = { ...SOLTO_O, ...maoNoB('paulo', 1, TINT_PEGA) }, A = t < 12.8 ? reta(W0, NO, kt) : angMix(NO, SOLTO_O, kb);   // a volta GIRA os ângulos (o cotovelo desce junto): em reta a mão passava pelo quadril com o cotovelo para fora (W12)
    P_('paulo', ...PQ, { e: t < 12.95 ? 'serenoN' : fN(12.95, 13.72), look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.1 * ku, aceno: ac, ...SOLTO_O, armR: A.armR, bendR: A.bendR });
    if (t < 12.75) penaMao(kt); else penaPousada();
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 15.85) {
    // ——— 07 · "pronto, já cumpriu a lei inteira.": na beira da ESTRADA, as TÁBUAS DA LEI (lisas: nenhuma letra) em pé numa pedra; de perto, a câmera se aproxima devagar e
    //      uma LUZ SUAVE cresce ATRÁS delas de "já cumpriu" (14,37) até "lei" (15,02) ———
    _cena = '07 lei'; _foco = []; _alt = 0; _fora = true;
    amb('tarde');
    tabuasNaPedra(); const al = AL7();
    camMove(t, 13.9, 15.85, cAng(al, YAW8 - 4, 4.0, 30), cAng(al, YAW8 + 1, 3.75, 28), al, al, 34);   // [rev 1] de cima, ao longo da estrada: o fundo é o chão
    luzTabuas(ease(t, TAB_T0, TAB_T1));
    _tabChave = { desde: 14.9 };
  } else if (t < 19.2) {
    // ——— 08 · "alguém deve ficar tipo: 'pera, e os mandamentos todos?'": mais aberto, o ANCIÃO ao lado das tábuas; olha para elas e, em "pera" (17,31), se vira para o
    //      lado (para Paulo, no contraplano do 09) perplexo, a cabeça inclinada e a palma ESQUERDA aberta para as tábuas ("e os mandamentos todos?"), falando ———
    _cena = '08 pera'; _foco = ['povo1']; _alt = 0.40; _fora = true;
    amb('tarde');
    camMove(t, 15.85, 19.2, CAM8_0(), CAM8_1(), AL8, AL8, 36);   // [rev 1] de cima, ao longo da estrada (sem morro nem céu atrás da cabeça)
    tabuasNaPedra();
    const kp = ease(t, 17.45, 17.9);
    P_('povo1', ...P1E, { e: t < 16.95 ? 'serenoN' : t < 17.31 ? 'perplexo' : fP(17.31, 18.96), look: lookP1(t), cabeca: 4 * ease(t, 17.3, 17.7), ...vai(FALA_E, kp), concha: kp > 0.85 ? 'e' : null });   // (a palma só abre com a mão já no alto: no caminho ela passa pelo quadril — D2)
    luzTabuas(1);   // depois do ancião posto (a luz fica atrás dele: a profundidade dele neste quadro, regra 198)
    _duvida = { ks: ['povo1'], desde: 17.4 };
  } else if (t < 23.25) {
    // ——— 09 · "e ele: 'não adulterar, não matar, não furtar, não cobiçar…": o CONTRAPLANO: Paulo de frente, de perto, olha para o lado de quem perguntou e responde; a PALMA
    //      do "não" sobe à frente do peito no 1º "não" (19,69) e fica; um aceno curto em cada "não" (20,76 · 21,53 · 22,50), como quem conta — nada da lista é encenado ———
    _cena = '09 lista'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a9 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 19.2, 23.25, pos(a9, -5, 5.0, 0.05), pos(a9, -2, 4.8, 0.05), a9, a9, 34); }
    const ac = pulsoAc(t, [20.76, 21.53, 22.50], 5, 0.4);
    P_('paulo', ...PQ, { e: fN(19.69, 23.08), look: -0.45, ergue: 0.1, aceno: ac, ...naoL(ease(t, 19.42, 19.87)) }); _falam.push('paulo'); _naoOk = 'paulo';   // a palma DE PÉ aqui é o "não" aprovado (regra 3), não a palma da fala (regra 75)
    _contra133 = { ks: ['paulo'], de: 'povo1', look: lookP1(19.2 - 1 / 30) };
  } else if (t < 26.9) {
    // ——— 10 · "tudo isso se resume em: 'ama o próximo como você se ama'.": mais adiante na estrada, o FIEL chega ao lado do ANCIÃO e põe a mão no OMBRO dele em "ama"
    //      (24,89): a acolhida; os dois sorriem e se olham ———
    _cena = '10 acolhe'; _foco = ['povo1', 'fiel']; _alt = 0.40; _fora = true;
    amb('tarde');
    const al = [(P1A[0] + FLA[0]) / 2, 1.3, (P1A[1] + FLA[1]) / 2];
    camMove(t, 23.25, 26.9, pos(al, 0, 5.7, 0.1), pos(al, 0, 5.4, 0.1), al, al, 34);
    const ko = ease(t, OMB_T0, OMB_T1);
    P_('povo1', ...P1A, { e: t < 25.0 ? 'serenoN' : 'alegre', look: 0.6, cabeca: 4 * ease(t, 25.0, 25.4) });
    poe('fiel', ...FLA);
    P_('fiel', ...FLA, { e: t < 25.0 ? 'serenoN' : 'alegre', look: -0.6, cabeca: -4, ...maoOmbro('fiel', 'povo1', -1, ko, 0, 10) });
    _grupo = { nome: 'acolhida', ks: ['povo1', 'fiel'], n: 2, cabecas: true };
  } else if (t < 29.4) {
    // ——— 11 · "e não é amor de discurso, não; ele corta:": Paulo pela direita, mais aberto; BALANÇA a cabeça devagar em "não é amor de discurso" e, em "corta" (28,93),
    //      a PALMA do "não" sobe à frente do peito ———
    _cena = '11 corta'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 26.9, 29.4, pos(alP, -32, 5.0, 0.2), pos(alP, -29, 4.7, 0.2), alP, alP, 36);
    const ng = t > 27.1 && t < 28.1 ? 6 * Math.sin((t - 27.1) * 2 * Math.PI / 0.5) : 0;
    P_('paulo', ...PQ, { e: 'serenoN', look: 0, ergue: 0.1, nega: ng, ...naoL(ease(t, 28.75, 29.2)) });
  } else if (t < 31.45) {
    // ——— 12 · "'amor não faz mal pro próximo'.": a RUA de Roma; o MOÇO OFERECE à VIZINHA uma tigela de ÁGUA (a água azul à vista): a tigela troca de dono em "mal"
    //      (30,3) e ela a recebe na palma e sorri: o cuidado concreto ———
    _cena = '12 agua'; _foco = ['vizinha', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(PAR_A.vizinha[0] + PAR_A.moco[0]) / 2, 1.05, 0.5];
    camMove(t, 29.4, 31.45, pos(al, 2, 5.4, 0.35), pos(al, 0, 5.2, 0.35), al, al, 36);
    poe('moco', ...PAR_A.moco); poe('vizinha', ...PAR_A.vizinha);
    const M = V3(al[0], (1000 - 548) * 0.002 * cards.moco.m.scale.x, 0.5);
    const E = entrega133(t, 'moco', -1, 'vizinha', 1, M, AGU_T0, AGU_TP);
    P_('moco', ...PAR_A.moco, { e: 'alegre', look: -0.35, ...SOLTO_O, ...E.a, segura: t < AGU_TP });
    P_('vizinha', ...PAR_A.vizinha, { e: t < 30.5 ? 'serenoN' : 'alegre', look: 0.35, ...SOLTO_O, ...E.b, segura: t >= AGU_TP });
    const dono = poeTig(t, 'moco', -1, 'vizinha', 1, AGU_TP);
    if (t >= AGU_T0 && t < AGU_TP + 0.3) { const off = TIG.position.clone().sub(maoW(dono, dono === 'moco' ? -1 : 1)); _dar = { nome: 'tigela', obj: TIG, destino: naFrente(M, ['moco', 'vizinha']).add(V3(0, 0.02, 0)), palavra: AGU_TP, desde: AGU_T0 + 0.05, dono, recebe: 'vizinha', alt: altTig }; }
    _borda5.push(['a tigela', [TIG]]);
    _grupo = { nome: 'cuidado', ks: ['vizinha', 'moco'], n: 2, cabecas: true };
  } else if (t < 34.75) {
    // ——— 13 · "no fim, fica esse clima meio silencioso de cair a ficha:": Paulo de LONGE, pela esquerda, parado olhando a folha; a casa escurece um pouco e, em "cair a
    //      ficha" (33,88), uma LUZ SUAVE cresce ATRÁS dele (nunca disco, nunca na frente: regras 13/28) e o rosto se ergue, sereno ———
    _cena = '13 ficha'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    const kd = ease(t, 31.6, 33.4); hemi.intensity *= 1 - CASA_ESCURO * kd; key.intensity *= 1 - CASA_ESCURO * kd;
    camMove(t, 31.45, 34.75, pos(alP, -18, 6.0, 0.35), pos(alP, -15, 5.5, 0.3), alP, alP, 38);
    const ku = ease(t, 33.85, 34.35), kl = ease(t, LUZP_T0, LUZP_T1);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.12 * ku });
    luzAtras('paulo', kl); contraluzDe('paulo', kl); glowSemChao();   // [rev 3] sem o corte do contraluz no piso (L5)
    if (t >= LUZP_T1) _luzMente = { ks: ['paulo'] };
  } else if (t < 36.55) {
    // ——— 14 · "se tem amor de verdade,": a RUA de Roma, os QUATRO juntos no fim da tarde (a rua um pouco mais escura); a luz quente ATRÁS de cada um, a mesma de 128;
    //      sorriem e se olham ———
    _cena = '14 juntos'; _foco = [...GALERA4]; _alt = 0.25; _fora = true;
    amb('roma'); skyMat.uniforms.top.value.set(AMB.tardeM.top); skyMat.uniforms.hor.value.set(AMB.tardeM.hor);   // [rev 1] o CÉU do fim da tarde aprovado (tardeM: o azul mais fundo — regra 23: nunca laranja); no 'roma' puro ele era de meio-dia
    const al = [AX, 1.0, 0.5];
    camMove(t, 34.75, 36.55, pos(al, -5, 9.0, 0.3), pos(al, -3, 8.6, 0.35), al, al, 40);   // [rev 1] mais BAIXA, pela esquerda, e ENTRANDO (9,0 → 8,6 m): o 02 é alto, pela direita e quase parado
    hemi.intensity *= 1 - RUA_ESCURO; key.intensity *= 1 - RUA_ESCURO;
    const kl = ease(t, 34.75, 35.2);
    galera133({ pobre: { look: 0.35 }, vizinha: { look: 0.2 }, fiel: { look: -0.2 }, moco: { look: -0.35 } }, { e: 'alegre', aceno: pulsoAc(t, [35.15]) });
    for (const k of GALERA4) { contraluzDe(k, LUZ_RUA * (0.55 + 0.45 * kl)); _luzAtras.push(k); }
    if (t > 35.25) { _luzTodos = [...GALERA4]; _luzMente = { ks: [...GALERA4] }; }
  } else {
    // ——— 15 · "o resto começa a se encaixar.": Paulo de perto, pela direita, sereno, a luz suave ATRÁS dele (a mesma do 13); sorri em "encaixar" (37,07) ———
    _cena = '15 encaixa'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    hemi.intensity *= 1 - CASA_ESCURO; key.intensity *= 1 - CASA_ESCURO;
    { const a15 = [PQ[0] + 0.24, 1.2, PQ[1]];   // [rev 2] 12 cm para a escrivaninha e o campo um pouco mais aberto (fov 38): o vasinho INTEIRO no quadro (estava cortado pela borda direita: K5)
      camMove(t, 36.55, DUR, pos(a15, 12, 4.7, 0.05), pos(a15, 9, 4.4, 0.05), a15, a15, 38); }
    P_('paulo', ...PQ, { e: t < 37.0 ? 'serenoN' : 'alegre', look: 0, ergue: 0.12, aceno: pulsoAc(t, [37.15], 4, 0.5) });
    luzAtras('paulo', 1); contraluzDe('paulo', 1); _luzMente = { ks: ['paulo'] };
  }
