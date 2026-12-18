

  // ——— [128] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  // [128] as câmeras B e C de 123 com o alvo 0,1 m para a ESQUERDA da escrivaninha: a pena e o pergaminho ficam INTEIROS a ≥ 5% da borda (K3; com o alvo de 123 eles ficavam a 2,6%)
  const camB2 = (a, b) => closeA([PQ[0] + 0.25, PQ[1]], a, b, -16, -19, 5.0, 4.9, 1.15);
  const camC2 = (a, b) => closeA([PQ[0] + 0.25, PQ[1]], a, b, -8, -6, 4.45, 4.35, 1.15);
  const ORA_G = { ...ikRamo(-1, 290, 556, -1), ...ikRamo(1, 310, 556, 1), ora: true };   // mãos postas um pouco mais BAIXAS que ORA_B (o capuz da vizinha: W13 a ≥ 3%)
  // a GALERA de Roma com o pobre (quatro em fileira)
  const galera4 = (p = {}, base = {}) => { for (const k of GALERA4) P_(k, ...RG4[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'galera', ks: GALERA4, n: 4, cabecas: true }; _galera4 = true; };
  // a PENA na mão de Paulo (penaNaMao de 108/123) com o giro da ponta indo do da escrita (−0,45) ao do tinteiro (−0,3) — a pena só sai da mão quando a mão chega ao tinteiro
  const penaMao = kr => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, lerp(yawDe(PENA), 0, kr), lerp(-0.45, -0.3, kr)); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const TINT_PEGA = V3(TINT.x, ESCR_H + 0.012 + 0.06, TINT.z);   // onde a mão solta a pena: a pega da pena já em pé no tinteiro
  // quem ANDA na estrada (o mesmo passo para todos: a mesma fase)
  const andaP = (k, tt) => (tt < PARA_T || k !== 'fiel' || (tt > VOLTA_T[0] + 0.1 && tt < VOLTA_T[1] - 0.1)) ? passo(tt, k === 'fiel' && tt > VOLTA_T[0] ? ANDA_F * 1.6 : ANDA_F) : {};

  if (t < 2.17) {
    // ——— 01 · "Paulo tá lá escrevendo pros cristãos de Roma,": a casa à noite; PAULO de pé ao lado da escrivaninha alta ESCREVE na folha em branco (sem letra nenhuma);
    //      a câmera do lado ESQUERDO, um pouco alta (as outras histórias de Romanos abrem pela direita) ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    const al = [PQ[0] + 0.25, 1.2, PQ[1]];
    camMove(t, 0, 2.17, pos(al, -10, 4.9, ESCREVE_DY), pos(al, -7, 4.6, ESCREVE_DY), al, al, 36);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 6) }); penaNaMao();
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 6.95) {
    // ——— 02 · "na moral, só querendo que a galera entenda como viver de verdade, não só no automático.": a RUA de Roma; os QUATRO (o pobre, a vizinha, o fiel e o
    //      moço) conversam entre si; em "galera" (3,54) viram o rosto para nós e em "viver de verdade" (4,58–5,52) sorriem; a câmera se aproxima devagar ———
    _cena = '02 galera'; _foco = [...GALERA4]; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.0, 0.5];
    camMove(t, 2.17, 6.95, pos(al, -5, 8.95, 0.6), pos(al, -2, 8.65, 0.6), al, al, 40);
    const kv = ease(t, 3.45, 3.9);
    galera4({ pobre: { look: 0.4 * (1 - kv) }, vizinha: { look: -0.35 * (1 - kv) }, fiel: { look: 0.35 * (1 - kv) }, moco: { look: -0.4 * (1 - kv) } }, { e: t < 4.7 ? 'serenoN' : 'alegre', ergue: 0.1 * kv });
  } else if (t < 8.85) {
    // ——— 03 · "ele chega todo sincero e manda:": Paulo escreve; em "chega" (7,26) a mão LEVA a pena até o tinteiro e a deixa em pé nele (7,3–7,75), volta solta,
    //      e o rosto sai da folha e vem para nós em "sincero" (7,94) ———
    _cena = '03 sincero'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camA(6.95, 8.85);
    const kt = ease(t, 7.3, 7.75), kb = ease(t, 7.8, 8.25), ku = ease(t, 7.65, 8.1);
    const W0 = escrevePose(Math.min(t, 7.3), 6), NO = { ...SOLTO_O, ...maoNoB('paulo', 1, TINT_PEGA) }, A = t < 7.8 ? reta(W0, NO, kt) : reta(NO, SOLTO_O, kb);
    P_('paulo', ...PQ, { e: t < 7.9 ? 'serenoN' : 'calmo', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.12 * ku, ...SOLTO_O, armR: A.armR, bendR: A.bendR });
    if (t < 7.75) penaMao(kt); else penaPousada();
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 11.55) {
    // ——— 04 · "'pelo amor, pela misericórdia de Deus…": Paulo de perto, fala calmo; em "amor" (9,35) a palma ESQUERDA se abre para cima, para quem ouve (regra 58),
    //      e em "misericórdia" (10,08) o rosto se ergue um pouco ———
    _cena = '04 misericordia'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camC2(8.85, 11.55);
    const kp = ease(t, 9.3, 9.75), ku = ease(t, 10.05, 10.5);
    P_('paulo', ...PQ, { e: fC(8.98, 11.36), look: 0, ergue: 0.12 + 0.13 * ku, ...vai(FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('paulo');
  } else if (t < 13.48) {
    // ——— 05 · "entrega vocês mesmos pra ele,": a ESTRADA no fim da tarde; o FIEL, sozinho, ABRE as mãos para cima em "entrega" (11,74–12,2): o gesto de quem se oferece
    //      (nada de altar nem de animal); o rosto se ergue devagar ———
    _cena = '05 entrega'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('tarde');
    const al = [FE[0], 1.1, FE[1]];
    camMove(t, 11.55, 13.48, pos(al, 22, 4.7, 0.3), pos(al, 19, 4.4, 0.3), al, al, 36);
    const kc = lin(t, 11.74, 0.45), ku = ease(t, 11.9, 12.5);
    // [rev 1 v129] a OFERTA (não o "sei lá" do 12): as mãos abertas sobem à frente do peito, o rosto se ERGUE bem e sorri sereno
    P_('fiel', ...FE, { e: t < 12.1 ? 'serenoN' : t < 12.6 ? 'alegre' : 'serenoSorri', ergue: 0.38 * ku, ...angMix(SOLTO_O, OFERTA, kc), concha: kc > 0.5 });   // [rev 2 v129] sorri ao erguer o rosto e FECHA os olhos (12,6): o 06 começa igual; fechados 12,6–14,55 (1,95 s < 2 s: regra dos olhos fechados)
    _oferta = { k: 'fiel', desde: 12.5 };
  } else if (t < 16.6) {
    // ——— 06 · "tipo um sacrifício vivo, santo, que agrada.": mais aberto, do outro lado; o FEIXE de luz (o de 108/118) DESCE de fora do quadro sobre o fiel de mãos
    //      abertas em "sacrifício" (13,95–14,95: chega em "vivo"), a POÇA pousa nos pés e o halo nasce quando a ponta passa a cabeça; ele sorri em "agrada" (15,88) ———
    _cena = '06 sacrificio'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('tarde');
    const al = [FE[0], 1.0, FE[1]];
    camMove(t, 13.48, 16.6, pos(al, -12, 7.2, 0.6), pos(al, -10, 6.9, 0.6), al, al, 38);
    const ku = ease(t, 14.85, 15.3);
    P_('fiel', ...FE, { e: t < 14.55 ? 'serenoSorri' : 'alegre', ergue: 0.38, ...OFERTA }); _oferta = { k: 'fiel', desde: 13.48 };   // [rev 2 v129] (o _oferta tinha caído DENTRO do comentário na edição da rev 2: os testes O1 acusaram)
    //   // [rev 2 v129] começa como o 05 termina (olhos FECHADOS, sorriso sereno: nada de salto no corte) e abre os olhos quando a luz CHEGA nele (a ponta passa a cabeça ~14,6), sorrindo até "agrada" (15,88); fechados 12,6–14,55 (< 2 s)    // [rev 1 v129] a mesma OFERTA do 05
    feixeSobre('fiel', FEIXE_T1, ...FE);
    if (_feixe) { const u = clamp((topoCartao('fiel').y - _feixe.ponta) / 1.2, 0, 1); contraluzDe('fiel', HALO_EXTRA * u * u * (3 - 2 * u)); }   // + o contraluz largo de 104 (o do 17 de 123): o halo ≥ 40 no pixel (B7), no MESMO tempo do de feixeSobre
    if (t >= FEIXE_T1 + 1.0) _recebe = { k: 'fiel' };
  } else if (t < 19.7) {
    // ——— 07 · "e o mais doido é que ele não tá falando de ritual bonitinho não,": Paulo, mais aberto; sorri e BALANÇA a cabeça devagar em "não tá falando" (17,81) ———
    _cena = '07 ritual'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camA(16.6, 19.7);
    const ng = t > 17.85 && t < 18.85 ? 6 * Math.sin((t - 17.85) * 2 * Math.PI / 0.5) : 0;
    P_('paulo', ...PQ, { e: t < 19.3 ? 'alegre' : 'calmo', look: 0, ergue: 0.1, nega: ng, ...SOLTO_O });   // (volta ao 'calmo' antes do corte: o 08 começa falando calmo, regra 81)
  } else if (t < 23.1) {
    // ——— 08 · "ele solta: 'isso aí é o culto racional de vocês',": Paulo de perto, do outro lado; fala calmo e abre a palma ESQUERDA para cima, para quem ouve, em "isso aí"
    //      (20,5); acena com a cabeça em "racional" (21,6) ———
    _cena = '08 racional'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camB2(19.7, 23.1);
    const kp = ease(t, 20.35, 20.8), ac = t > 21.6 && t < 22.05 ? 6 * Math.sin(Math.PI * (t - 21.6) / 0.45) : 0;
    P_('paulo', ...PQ, { e: fC(19.72, 22.88), look: 0, ergue: 0.1, aceno: ac, ...vai(FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('paulo');
  } else if (t < 26.3) {
    // ——— 09 · "tipo, vida entregue mesmo, escolha por escolha.": a RUA de Roma, de perto; a VIZINHA PARTILHA o pão com o POBRE: as duas mãos se encontram no meio e o pão
    //      passa de mão em mão em "entregue" (24,3); ele recebe em concha, recolhe o pão à frente do peito e os dois sorriem em "escolha por escolha" ———
    _cena = '09 pao'; _foco = ['vizinha', 'pobre']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(PAR12.pobre[0] + PAR12.vizinha[0]) / 2, 1.05, 0.5];
    camMove(t, 23.1, 26.3, pos(al, 7, 5.4, 0.4), pos(al, 5, 5.25, 0.4), al, al, 36);   // [rev 1 v129] yaw 7 → 5 (era 4 → 2); [rev 2] 7 → 6 tira a lasca do batente mas o brilho salta > 30 no corte 09 → 10, e 8 põe a aresta da casa sobre o pobre: fica 7 → 5 (era 4 → 2): o batente escuro da porta sai da borda direita
    poe('vizinha', ...PAR12.vizinha); poe('pobre', ...PAR12.pobre);
    const M = V3(al[0], (1000 - 548) * 0.002 * cards.vizinha.m.scale.x, 0.5);
    const E = entregaPao(t, 'vizinha', -1, 'pobre', 1, M, PAO_T0, PAO_TP);
    P_('vizinha', ...PAR12.vizinha, { e: 'alegre', look: -0.35 * (1 - ease(t, 24.8, 25.2)), ...SOLTO_O, ...E.a, segura: t < PAO_TP });
    const kL = ease(t, PAO_TP + 0.25, PAO_TP + 0.75), G2 = GUARDA2(), mL = angMix(SOLTO_O, G2, kL);   // [rev 1 v129] a mão ESQUERDA vem junto: o pão nas duas mãos em concha
    P_('pobre', ...PAR12.pobre, { e: t < 24.55 ? 'serenoN' : 'alegre', look: 0.35 * (1 - ease(t, 24.8, 25.2)), ...SOLTO_O, ...E.b, armL: mL.armL, bendL: mL.bendL, ...(kL > 0.5 ? { concha: 'd' } : {}), segura: t >= PAO_TP });
    const dono = poePao(t, 'vizinha', -1, 'pobre', 1, PAO_TP, L);
    if (t >= PAO_T0 && t < PAO_TP + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, ['vizinha', 'pobre']).add(offB), palavra: PAO_TP, desde: PAO_T0 + 0.05, dono, recebe: 'pobre', alt: altPao }; }
    _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]);
    _grupo = { nome: 'partilha', ks: ['vizinha', 'pobre'], n: 2, cabecas: true };
  } else if (t < 28.0) {
    // ——— 10 · "aí ele já corta o clima e fala:": a ESTRADA, câmera FIXA; o FIEL, a MULHER de véu e o MOÇO andam para a direita, os três no MESMO passo e na mesma direção
    //      (o "padrão" do mundo) ———
    _cena = '10 padrao'; _foco = ['fiel', 'povo2', 'moco']; _alt = 0.25; _fora = true;
    amb('tarde');
    // [rev 1 v129] a câmera ACOMPANHA devagar (0,32 m/s, mais devagar que o passo: eles andam para a direita na tela); o fiel 1,6 m atrás dos outros
    const a0 = [MX + DXA - 1.45, 1.0, ZE], a1 = [MX + DXA - 0.72, 1.0, ZE];
    // LINEAR (0,43 m/s constante): o camMove suaviza e no meio do plano a câmera chegava a 0,64 m/s, MAIS que o passo (0,58): eles paravam/voltavam na tela (N1)
    const camLin = tt => { const k = clamp((tt - 26.3) / 1.7), aK = a0.map((v, i) => lerp(v, a1[i], k)); camAt(pos(aK, 0, 9.15, 0.5), aK, 40, false); };
    camLin(t); _camSpec = { a: 26.3, b: 28.0, f: camLin };
    for (const k of ['fiel', 'povo2', 'moco']) P_(k, xAnda(k, t), ZE, { e: 'serenoN', look: 0.3, ...andaP(k, t) });
    _grupo = { nome: 'quem anda', ks: ['fiel', 'povo2', 'moco'], n: 3, cabecas: true }; _anda = { ks: ['fiel', 'povo2', 'moco'], passo: {}, vx: {} };
    for (const k of _anda.ks) { _anda.passo[k] = andaP(k, t).walk; _anda.vx[k] = xAnda(k, t + 0.01) - xAnda(k, t); }
  } else if (t < 29.8) {
    // ——— 11 · "'não entra na forma desse mundo, não',": mais perto, câmera FIXA; o FIEL PARA em "entra" (28,17) enquanto os outros seguem no mesmo passo e saem pela
    //      direita; ele vira o rosto para o outro lado e VOLTA andando para a esquerda ("outro caminho", 28,85–29,75) ———
    _cena = '11 forma'; _foco = ['fiel']; _alt = 0.30; _fora = true;
    amb('tarde');
    // [rev 1 v129] OUTRO ângulo (yaw 19°, ≥ 15° do 10; [rev 2] 22 → 19: a torre da aldeia saía fatiada na borda esquerda) e mais perto, câmera FIXA: o fiel sozinho (os dois que seguem estão 1,6 m à frente: FORA do quadro desde o 1º quadro)
    const al = [MX + DXA - 2.3, 1.0, ZE];
    camAt(pos(al, 19, 5.6, 1.0), al, 40);
    const kv = ease(t, 28.45, 28.85);
    P_('fiel', xAnda('fiel', t), ZE, { e: 'serenoN', look: 0.3 - 0.75 * kv, ...andaP('fiel', t) });
    for (const k of ['povo2', 'moco']) P_(k, xAnda(k, t), ZE, { e: 'serenoN', look: 0.3, ...andaP(k, t) });
    _partida = { fiel: proj(xAnda('fiel', t), 1.0, ZE)[0] }; _anda = { ks: ['povo2', 'moco'], para: 'fiel', parado: t > PARA_T + 0.35 && t < VOLTA_T[0], passo: {}, vx: {} };
    for (const k of _anda.ks) { _anda.passo[k] = andaP(k, t).walk; _anda.vx[k] = xAnda(k, t + 0.01) - xAnda(k, t); }
  } else if (t < 33.55) {
    // ——— 12 · "e geral fica meio 'pera… então faz o quê?'": mais adiante na estrada, os dois que seguiram PARAM e se viram para trás, para onde o fiel foi: confusos;
    //      o moço abre as mãos para cima ("faz o quê?", 32,58) e a mulher inclina a cabeça ———
    _cena = '12 pera'; _foco = ['povo2', 'moco']; _alt = 0.40; _fora = true;
    amb('tarde');
    const al = [MX + 2.65, 1.0, ZE];
    camMove(t, 29.8, 33.55, pos(al, -18, 5.6, 1.4), pos(al, -15, 5.3, 1.4), al, al, 36);
    const kq = ease(t, 32.35, 32.8), kv = ease(t, 29.9, 30.4);
    P_('povo2', ...PARADOS.povo2, { e: t < 31.2 ? 'serenoN' : 'confuso', look: -0.45 * kv, cabeca: 4 * ease(t, 31.2, 31.6) });
    P_('moco', ...PARADOS.moco, { e: t < 31.2 ? 'serenoN' : fQ(32.26, 33.28), look: -0.45 * kv, cabeca: -4 * ease(t, 32.35, 32.7), ...angMix(SOLTO_O, FALA_E, kq), ...(kq > 0.5 ? { concha: 'e' } : {}) });   // [rev 1 v129] UMA palma aberta para o lado ("e aí?") e a cabeça inclinada: nada do gesto das duas mãos na cintura (que era o da oferta) if (t >= 32.26) _falam.push('moco');
    _grupo = { nome: 'geral', ks: ['povo2', 'moco'], n: 2, cabecas: true }; _duvida = { ks: ['povo2', 'moco'], desde: 31.3 };
  } else if (t < 36.75) {
    // ——— 13 · "e ele: 'se transforma pela renovação da mente',": o FIEL de perto, o céu atrás; a LUZ quente cresce ATRÁS dele (os ombros e a cabeça: o contraluz de
    //      098/104, nunca na frente nem tingindo o rosto) de "transforma" (34,38) até "renovação" (35,4) e o rosto se ACENDE num sorriso em "mente" (36,04) ———
    _cena = '13 mente'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('tarde');
    closeA(FE, 33.55, 36.75, 16, 13, 4.3, 4.05, 1.3, 34, -0.1);
    const kl = ease(t, 34.4, 35.35), ku = ease(t, 34.4, 35.0);
    P_('fiel', ...FE, { e: t < 36.0 ? 'serenoN' : 'alegre', look: -0.3 * (1 - ease(t, 33.75, 34.25)), ergue: 0.2 * ku, ...SOLTO_O });
    luzAtras('fiel', kl); contraluzDe('fiel', kl);
    if (t >= 35.4) _luzMente = { ks: ['fiel'] };
  } else if (t < 41.0) {
    // ——— 14 · "como quem diz: muda o jeito de pensar pra não ser puxado pelo padrão de fora.": Paulo de perto, fala calmo; acena em "muda" (37,77) e balança a cabeça
    //      devagar em "puxado" (39,4) ———
    _cena = '14 jeito'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camB2(36.75, 41.0);
    const ac = t > 37.75 && t < 38.2 ? 6 * Math.sin(Math.PI * (t - 37.75) / 0.45) : 0, ng = t > 39.4 && t < 40.4 ? 6 * Math.sin((t - 39.4) * 2 * Math.PI / 0.5) : 0;
    P_('paulo', ...PQ, { e: fC(36.87, 40.84), look: 0, ergue: 0.1, aceno: ac, nega: ng, ...SOLTO_O }); _falam.push('paulo');
  } else if (t < 43.05) {
    // ——— 15 · "e ele fecha com um negócio bem direto:": de cima, do lado esquerdo; Paulo olha a folha e, em "fecha" (41,37), ergue o rosto para nós; acena firme (sem raiva)
    //      em "direto" (42,58) ———
    _cena = '15 direto'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    const al = [PQ[0] + 0.25, 1.15, PQ[1] + 0.15];
    camMove(t, 41.0, 43.05, cAng(al, -24, 5.0, 22), cAng(al, -22, 4.9, 22), al, al, 38);
    const ku = ease(t, 41.35, 41.85), ac = t > 42.55 && t < 43.0 ? 7 * Math.sin(Math.PI * (t - 42.55) / 0.45) : 0;
    P_('paulo', ...PQ, { e: t < 41.9 ? 'serenoN' : 'calmo', look: 0.4 * (1 - ku), queixo: 0.25 * (1 - ku), ergue: 0.1 * ku, aceno: ac, ...SOLTO_O });
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 48.65) {
    // ——— 16 · "'faz isso pra vocês provarem qual é a vontade de Deus — boa, agradável e perfeita'.": a RUA de Roma, os QUATRO juntos (o pobre com o pão), a câmera
    //      contorna devagar o grupo (um plano só: nada de jump cut); a rua escurece um pouco e, em "vontade" (45,52), a LUZ quente nasce ATRÁS de cada um e eles sorriem;
    //      acenam devagar em "boa", "agradável" e "perfeita" ———
    _cena = '16 vontade'; _foco = [...GALERA4]; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.0, 0.5];
    camMove(t, 43.05, 48.65, pos(al, -5, 8.95, 0.6), pos(al, 1, 8.65, 0.8), al, al, 40);
    const kl = ease(t, 45.5, 46.2), kd = ease(t, 44.4, 45.6); hemi.intensity *= 1 - RUA_ESCURO * kd; key.intensity *= 1 - RUA_ESCURO * kd;   // a rua ESCURECE devagar antes da luz (regras 42/91: a luz quente sobre a parede creme somava < 40)
    const ac = [46.75, 47.2, 47.95].reduce((s, a) => s + (t > a && t < a + 0.4 ? 5 * Math.sin(Math.PI * (t - a) / 0.4) : 0), 0);
    galera4({ pobre: { ...ORA_G, concha: true, segura: true }, vizinha: { ...ORA_G }, moco: { ...ORA_G }, fiel: { ...ORA_G } }, { e: t < 46.1 ? 'serenoN' : 'alegre', ergue: 0.12, aceno: ac });
    poePao(t, 'pobre', 1, 'pobre', 1, 0, L); _paoReg = { dono: 'pobre' };   // [rev 1 v129] no 16 o pobre segura o pão nas DUAS mãos juntas em concha, a mesma geometria aprovada das mãos postas dos outros (ORA_G: os cotovelos junto do corpo,
    //   v 556): com o pão na mão direita, ao lado, a mão dele encostava no braço da vizinha (a 0,8 m)
    for (const k of GALERA4) { contraluzDe(k, LUZ_RUA * kl); _luzAtras.push(k); }   // (só o contraluz largo: o pool 'p' tem 14 peças, 4 × 4 não cabiam e o moço ficava sem luz)
    if (t > 46.25) { _luzTodos = [...GALERA4]; _luzMente = { ks: [...GALERA4] }; }
  } else if (t < 52.6) {
    // ——— 17 · "no fim, fica aquela sensação de que não é sobre parecer certo por fora,": Paulo de perto, sereno; sorri e BALANÇA a cabeça devagar em "não é sobre" (50,71) ———
    _cena = '17 fora'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camC2(48.65, 52.6);
    const ng = t > 50.75 && t < 51.75 ? 6 * Math.sin((t - 50.75) * 2 * Math.PI / 0.5) : 0;
    P_('paulo', ...PQ, { e: t < 49.3 ? 'serenoN' : 'alegre', look: 0, ergue: 0.12, nega: ng, ...SOLTO_O });
  } else {
    // ——— 18 · "é sobre virar outra pessoa por dentro, dia após dia.": o FIEL de perto na estrada; o BRILHO cresce ATRÁS do peito em "virar" (53,04) e um PULSO redondo
    //      sai do peito em "dentro" (54,48); a luz atrás dele, o sorriso calmo até o fim ———
    _cena = '18 dentro'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('tarde');
    closeA(FE, 52.6, DUR, 12, 10, 4.4, 4.15, 1.3, 34, 0.3);
    const kb = ease(t, 53.0, 53.8);
    P_('fiel', ...FE, { e: t < 53.4 ? 'serenoN' : 'alegre', look: 0, ergue: 0.15, ...SOLTO_O });
    brilha('fiel', 0.9 * kb); luzAtras('fiel', 0.7 * kb); contraluzDe('fiel', kb); pulsos('fiel', t, [54.45]);
    if (t >= 53.8) _luzMente = { ks: ['fiel'] };
  }
