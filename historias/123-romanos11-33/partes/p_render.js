  // ——— [108] ajudantes do quadro ———
  const ORA_B = { ...ikRamo(-1, 290, 540, -1), ...ikRamo(1, 310, 540, 1), ora: true };   // mãos postas ABAIXO da ponta da barba (W13 a ≥ 3% também nos planos abertos)
  const galera = (p = {}, base = {}) => { for (const k of ['vizinha', 'fiel', 'moco']) P_(k, ...RG[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'galera', ks: ['vizinha', 'fiel', 'moco'], n: 3, cabecas: true }; };
  // Paulo ESCREVENDO: a mão direita sobre a folha, em traços curtos (o alvo anda na folha; nada de letra: a folha fica em branco), a PENA na mão
  const escreveW = (tt, vel = 6) => PERG.localToWorld(V3(0.2 + 0.015 * Math.cos(tt * vel * 1.7), ESCREVE_Y, 0.05 * Math.sin(tt * vel)));   // [rev 1] no pergaminho de lado (eixo local x = para a câmera)
  const escrevePose = (tt, vel) => ({ ...SOLTO_O, ...maoNoB('paulo', 1, escreveW(tt, vel)) });
  const penaNaMao = () => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, yawDe(PENA), -0.45); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const penaPousada = () => { PENA.visible = true; PENA.position.set(TINT.x, ESCR_H + 0.012, TINT.z); PENA.rotation.set(0, 0, -0.3); PENA.updateMatrixWorld(true); };   // [rev 1] em pé no tinteiro (deitada lia frigideira)
  const lamparina = (o = 1) => { if (!CHAMA2.visible) return; CHAMA2.quaternion.copy(cam.quaternion); CHAMA2.rotateZ(0.12 * Math.sin(t * 9)); CHAMA2.scale.y = CHAMA2.scale.x * (1 + 0.08 * Math.sin(t * 13)); CHAMA2.updateMatrixWorld(true);
    const F = chamaW2(); glow(F.x, F.y + 0.04, F.z - 0.32, 0.42, 0.75 * o); };   // o brilho atrás do vasinho (somado na frente, ele virava vidro)
  const ceuTemp = (x, k = 1, chuva = 1, y = 12) => tempestade(V3(x, y, -22), t, 0.9 * k, chuva);
  // [rev 1] o rolo FECHADO na mão direita, em pé (os rolos na vertical), um pouco à frente da mão; k = 0 deitado na mesa → 1 em pé na mão
  const pergNaMao = (k, P0 = null) => { const w = ROLO_D.position.x, qD = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0)), qM = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, 1), V3(1, 0, 0), V3(0, 1, 0)));
    const H = maoW('paulo', 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.06), A = P0 ? P0.clone().lerp(Hf, k) : Hf;   // sai do lugar do rolo na mesa e vai para a frente da mão
    PERG.quaternion.copy(qD).slerp(qM, k); PERG.updateMatrixWorld(true);
    const off = V3(w, 0.03, 0).applyQuaternion(PERG.quaternion); PERG.position.copy(A).sub(off); PERG.updateMatrixWorld(true); };
  const FALA_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };   // Paulo fala com a palma ESQUERDA para cima (a escrivaninha fica do lado direito: nada atrás do tampo)
  poe('paulo', ...PQ);

  // ——— [118] ajudantes do quadro ———
  const povo = (p = {}, base = {}) => { for (const k of ['povo1', 'povo2']) P_(k, ...PV[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'povo', ks: ['povo1', 'povo2'], n: 2, cabecas: true }; };
  const todos = (p = {}, base = {}) => { for (const k of TODOS) P_(k, ...G5[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'todo mundo', ks: TODOS, n: TODOS.length, cabecas: true }; };
  // o FEIXE que desce (de 108, plano 18): desce de fora do quadro em 1 s, a POÇA pousa depois que ele chega e o HALO nasce quando a ponta passa o topo da cabeça
  const feixeSobre = (k, a, X, Z) => { const kd = ease(t, a, a + 1.0), kp = ease(t, a + 0.95, a + 1.35); feixeDesce(k, FEIXE_O, kd); if (_feixe) _feixe.tPoca = a + 1.4;
    POCA_H.position.set(X, 0.045, Z + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
    const u = _feixe ? clamp((topoCartao(k).y - _feixe.ponta) / 1.2, 0, 1) : 0, kh = u * u * (3 - 2 * u); brilha(k, 0.6 * kh); luzAtras(k, 0.6 * kh); };


  // ——— [123] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  // a câmera dos closes de Paulo (as quatro de 118/108, aprovadas): A aberta (yaw 14 → 12, 6,4 m), B (−16 → −19, 5,0 m), C (−8 → −6, 4,45 m)
  const camA = (a, b) => closeA([PQ[0] + 0.15, PQ[1]], a, b, 14, 12, 6.4, 6.25, 1.1);
  const camB = (a, b) => closeA([PQ[0] + 0.15, PQ[1]], a, b, -16, -19, 5.0, 4.9, 1.15);
  const camE = (a, b) => { const al2 = [PQ[0] + 0.15, 1.2, PQ[1]]; camMove(t, a, b, pos(al2, 20, 3.75, 0.05), pos(al2, 18, 3.6, 0.05), al2, al2, 34); };   // a do 02 (de 118)
  const camC = (a, b) => closeA([PQ[0] + 0.15, PQ[1]], a, b, -8, -6, 4.45, 4.35, 1.15);
  // [123] nas paisagens abertas a névoa vai para LONGE: a névoa neutra sobre a terra/estrada ao longe fazia uma FRANJA CINZA colada ao céu no horizonte (ceu.mjs, regras 54/67)
  const semNevoa = () => { scene.fog.near = NEVOA[0]; scene.fog.far = NEVOA[1]; };
  const casa = () => { amb('paulo'); casaLuz(); };   // [123] SEM a lamparina da escrivaninha em todo o vídeo (fogo no quadro da luz de Deus confunde: lição dos revisores)
  const fechado = () => { pergaminho(0.18); pergNaMao(1); segura('rolo', 'paulo', 1, maoW('paulo', 1), '#e8d4a4'); };   // o rolo FECHADO na mão direita depois de "fecha" (plano 14); chamar DEPOIS do P_
  const PEITO_P = PEITO_B;   // a mão ESQUERDA deitada no peito, ABAIXO da ponta da barba (W13, regra 199)
  // as poses de Paulo de corpo: a mão esquerda no peito, a direita solta
  const peitoSolto = { ...SOLTO_O, armL: PEITO_P.armL, bendL: PEITO_P.bendL };
  // [rev 1] a PERGUNTA: a mão DIREITA (solta) abre a palma PARA CIMA para o lado, à altura do peito e acima do tampo (v < 490: regra 197), pelo vai() de SOLTO
  //   (o caminho aprovado de 108: o cotovelo baixo, nem W nem T); a esquerda fica no peito (o caminho do peito para fora subia o cotovelo: ombro em T)
  const FALA_Q = { ...SOLTO_O, ...ikBaixo(1, PALMA_Q[0], PALMA_Q[1]), concha: 'd' };
  const perguntaP = k => ({ ...vai(FALA_Q, k), armL: PEITO_P.armL, bendL: PEITO_P.bendL });
  const ROLO_POSE = SOLTO_O;   // [rev 2] o braço do rolo QUASE RETO para baixo, o rolo ao lado da coxa (o SEGURA_B fazia um "<" com o cotovelo para dentro)   // [rev 1] o rolo seguro MAIS BAIXO (a mão em v 650, o braço quase reto ao lado do corpo): com SEGURA_R (v 575) o braço fazia um "<" fechado
  const segRolo = { ...SOLTO_O, ...ROLO_POSE, armL: PEITO_P.armL, bendL: PEITO_P.bendL };   // [rev 1] a esquerda no peito, o rolo baixo ao lado (longe da mão no peito: sem "braços cruzados")   // a direita segura o rolo fechado (SEGURA_R, o fim do 21 de 118) e a esquerda SOLTA: com a esquerda no peito os antebraços se sobrepunham na tela e liam "braços cruzados"
  // [123] SEM a palma para cima nas perguntas: o caminho peito → palma passava pela cintura com o cotovelo para fora (regras 82/96) e a palma direta saía em T (176);
  //   as perguntas se leem no rosto (erguido, a fala) e na cabeça (vira, balança)

  if (t < 2.0) {
    // ——— 01 · "Paulo tá ali escrevendo e, do nada,": a casa à noite; PAULO de pé ao lado da escrivaninha alta ESCREVE na folha em branco (o 01 de 118) ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    const al = [PQ[0] + 0.25, 1.2, PQ[1]];
    camMove(t, 0, 2.0, pos(al, 12, 5.0, ESCREVE_DY), pos(al, 10, 4.8, ESCREVE_DY), al, al, 36);   // [rev 1 · regra 149] mais ALTA: a mão com a pena fica à vista por cima do rolo da frente
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 6) }); penaNaMao();
  } else if (t < 4.1) {
    // ——— 02 · "ele fica tomado por essa noção de como Deus": do outro lado e mais perto (o 02 de 118); em "tomado" (2,55) a mão PARA de escrever e volta solta (a pena
    //      fica no tinteiro), o rosto se ERGUE devagar (maravilhado: rosto erguido, pupilas no centro, regra 71) e a mão esquerda DEITA no peito (3,3–3,75) ———
    _cena = '02 tomado'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    const al2 = [PQ[0] + 0.15, 1.2, PQ[1]];
    camMove(t, 2.0, 4.1, pos(al2, 20, 3.75, 0.05), pos(al2, 18, 3.6, 0.05), al2, al2, 34);
    const kf = ease(t, 2.6, 3.05), A = escrevePose(Math.min(t, 2.6), 6), Rr = reta(A, SOLTO_O, kf), ku = ease(t, 2.6, 3.3), kp = lin(t, 3.3, 0.45), Pg = gesto(PEITO_P, kp);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.3 * ku, armL: Pg.armL, bendL: Pg.bendL, armR: Rr.armR, bendR: Rr.bendR });
    if (kf < 0.05) penaNaMao(); else penaPousada();
  } else if (t < 5.9) {
    // ——— 03 · "é impossível de medir.": o CÉU ESTRELADO imenso sobre a estrada à noite (as estrelas de 087, que se acendem uma a uma em "impossível", 4,30); a câmera
    //      sobe devagar para o céu. Ninguém no quadro (Paulo pensa: o rosto dele erguido antes e depois) ———
    _cena = '03 medir'; _foco = []; _alt = 0; _fora = true;
    amb('ceuN');
    camMove(t, 4.1, 5.9, [MX - 8, 1.4, 9], [MX - 8, 1.4, 9], [MX - 12, 26, -88], [MX - 12, 26, -88], 52);   // parada: as estrelas ficam presas ao céu da tela (estrelasEm, de 087/091), espalhadas (nada de fileira: regra 35)
    estrelasEm(t, 4.3, 0.14);
  } else if (t < 7.9) {
    // ——— 04 · "ele solta, tipo: 'não, pera…'": Paulo de perto, o rosto ainda erguido e a mão no peito; fala calmo ———
    _cena = '04 pera'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camB(5.9, 7.9);
    P_('paulo', ...PQ, { e: fC(5.96, 7.40), look: 0, ergue: 0.3, ...peitoSolto }); _falam.push('paulo');
  } else if (t < 9.5) {
    // ——— 05 · "'que PROFUNDIDADE é essa": do alto do PENHASCO (o de 108), o VALE fundo lá embaixo (26 m: rio, campos, árvores); a câmera avança sobre a beirada e
    //      olha mais para baixo em "profundidade" (7,99). Ninguém no quadro ———
    _cena = '05 profundidade'; _foco = []; _alt = 0; _fora = true;
    amb('valeA'); semNevoa();   // [rev 2] a névoa longe: o planalto no alto do quadro não acinzenta (topo cinza)
    camMove(t, 7.9, 9.5, PROF_C[0], PROF_C[1], PROF_C[2], PROF_C[3], PROF_FOV);   // [rev 1] a BEIRADA em primeiro plano; a câmera AVANÇA sobre ela e olha cada vez mais para baixo (o abismo)   // [123] olhando ≥ 42° para baixo: o alto do rochedo e o horizonte ficam FORA (a névoa neutra sobre a terra ao longe fazia franja cinza junto ao céu)   // no AR, além da beirada, olhando AO LONGO do penhasco e para baixo: a parede de pedra despenca 26 m à esquerda até o vale (as árvores pequenas e o rio lá embaixo: a escala que lê "fundo"); a câmera inclina para baixo em "profundidade"
    semCortadas(7.9, 9.5, PROF_C, PROF_FOV);   // [rev 2] nenhuma árvore do vale cortada pela borda (regra 68)
    arvoresVale().forEach(m => { if (m.position.z > 20) m.visible = false; });   // [rev 2] só as árvores LONGE (junto da face): as perto da câmera liam o vale perto
  } else if (t < 11.5) {
    // ——— 06 · "de riqueza, sabedoria e conhecimento?'": Paulo de perto, maravilhado: o rosto erguido, um sorriso, e um aceno leve a cada palavra ———
    _cena = '06 riqueza'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camC(9.5, 11.5);
    const ac = [9.05, 9.65, 10.3].reduce((s, a) => s + (t > a && t < a + 0.4 ? 6 * Math.sin(Math.PI * (t - a) / 0.4) : 0), 0);
    P_('paulo', ...PQ, { e: fA(9.01, 11.08), look: 0, ergue: 0.3, aceno: ac, ...peitoSolto }); _falam.push('paulo');
  } else if (t < 15.2) {
    // ——— 07 · "os julgamentos e CAMINHOS de Deus são 'insondáveis'": a ESTRADA de terra (a de 108) que segue reta e SOME no horizonte, sob o céu do dia; a câmera
    //      anda devagar por ela. Ninguém no quadro ———
    _cena = '07 caminhos'; _foco = []; _alt = 0; _fora = true;
    amb('estradaA'); semNevoa();
    camMove(t, 11.5, 15.2, [MX - 30, 1.5, 0.55], [MX - 27, 1.5, 0.55], [MX + 60, 0.6, 0.55], [MX + 63, 0.6, 0.55], 50);
  } else if (t < 17.4) {
    // ——— 08 · "tipo, ninguém dá conta mesmo.": Paulo sorri e BALANÇA a cabeça devagar ("não dá para medir"), a mão no peito; no fim olha para o lado ———
    _cena = '08 ninguem'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camA(15.2, 17.4);
    const ng = t > 15.6 && t < 16.6 ? 6 * Math.sin((t - 15.6) * 9.4) : 0, kv = ease(t, 16.95, 17.35);
    P_('paulo', ...PQ, { e: 'alegre', look: 0.45 * kv, ergue: 0.3 * (1 - kv) + 0.1 * kv, nega: ng, ...peitoSolto });
  } else if (t < 20.7) {
    // ——— 09 · "aí ele vira e pergunta na lata: 'quem é que conhece a MENTE do Senhor?'": em "vira" (17,57) o rosto volta para nós (a mão no peito) e em "mente"
    //      (19,75) o rosto se ergue ———
    _cena = '09 mente'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camB(17.4, 20.7);
    const kv = ease(t, 17.55, 17.95), ku = ease(t, 19.7, 20.1);
    const kq = ease(t, 18.55, 19.0) * (1 - ease(t, 20.2, 20.6));
    P_('paulo', ...PQ, { e: t < 18.6 ? 'alegre' : fC(18.75, 20.54), look: 0.45 * (1 - kv), ergue: 0.1 + 0.15 * ku, ...perguntaP(kq) }); _falam.push('paulo');
  } else if (t < 23.0) {
    // ——— 10 · "e logo: 'quem foi conselheiro dele?'": o CÉU ESTRELADO de novo, mais aberto (o morro embaixo), as estrelas já acesas brilhando. Ninguém no quadro ———
    _cena = '10 conselheiro'; _foco = []; _alt = 0; _fora = true;
    amb('ceuN');
    camMove(t, 20.7, 23.0, [MX - 14, 1.6, 12], [MX - 14, 1.6, 12], [MX - 22, 24, -88], [MX - 22, 24, -88], 56);
    estrelasEm(t, 20.0, 0.0, ESTR_NDC2);   // já acesas (o mesmo céu), noutro lugar da tela
  } else if (t < 24.9) {
    // ——— 11 · "e ele continua, meio sem acreditar:": Paulo de perto, sorrindo, balança a cabeça devagar ("não acredito"), a mão no peito ———
    _cena = '11 continua'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camE(23.0, 24.9);
    const ng = t > 23.85 && t < 24.65 ? 6 * Math.sin((t - 23.85) * 7.85) : 0;
    P_('paulo', ...PQ, { e: t < 24.7 ? 'alegre' : 'calmo', look: 0, ergue: 0.2, nega: ng, ...peitoSolto });   // (volta ao 'calmo' antes do corte: o 12 começa falando calmo, regra 81)
  } else if (t < 28.3) {
    // ——— 12 · "'e quem foi que DEU algo primeiro pra depois COBRAR de volta?'": Paulo fala calmo, a mão no peito; em "cobrar" (27,0) o rosto sobe um pouco ———
    _cena = '12 cobrar'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camB(24.9, 28.3);
    const kq = ease(t, 25.2, 25.65) * (1 - ease(t, 27.75, 28.15));
    P_('paulo', ...PQ, { e: fC(24.9, 28.02), look: 0, ergue: 0.1 + 0.1 * ease(t, 27.0, 27.4), ...perguntaP(kq) }); _falam.push('paulo');
  } else if (t < 30.4) {
    // ——— 13 · "como assim alguém ia ter Deus em dívida.": Paulo mais aberto, a mão no peito; ele sorri e balança a cabeça ("como assim?") ———
    _cena = '13 divida'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camA(28.3, 30.4);
    const ng = t > 29.1 && t < 29.95 ? 6 * Math.sin((t - 29.1) * 7.4) : 0;
    P_('paulo', ...PQ, { e: t < 28.75 ? 'calmo' : 'alegre', look: 0, ergue: 0.1 + 0.1 * ease(t, 28.55, 29.0), nega: ng, ...peitoSolto });
  } else if (t < 32.6) {
    // ——— 14 · "aí ele fecha tudo bem calmo, tipo:": de cima (o 21 de 118); a mão direita vai ao rolo, FECHA o pergaminho em "fecha" (30,84–31,5) e o ERGUE na mão ———
    _cena = '14 fecha'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    const al = [PQ[0] + 0.15, 1.15, PQ[1] + 0.15];
    camMove(t, 30.4, 32.6, cAng(al, 11, 3.5, 24), cAng(al, 10, 3.4, 24), al, al, 38);
    const ka = ease(t, 30.84, 31.5); pergaminho(1 - 0.82 * ka); _obj = ['pergaminho', [PERG]]; _objMin = 0.10;
    const Rw = roloD().add(V3(0, 0.05, 0)), ki = ease(t, 30.48, 30.78), kl = ease(t, 31.03, 31.53);
    // [rev 1] a ESQUERDA FICA no peito do 14 ao 17 (descer do peito passava pelo cinto com o cotovelo para fora: regra 96); o rolo vai BAIXO, ao lado do corpo (SEGURA_B)
    const ESQ = PEITO_P;
    const NO = { ...SOLTO_O, ...maoNoB('paulo', 1, Rw) }, MID = { ...SOLTO_O, ...ikRamo(1, 450, 600, -1) }, P1 = ki < 0.5 ? reta(SOLTO_O, MID, 2 * ki) : reta(MID, NO, 2 * ki - 1),
      P2 = reta(NO, ROLO_POSE, kl), Pd = t < 31.03 ? P1 : P2;
    P_('paulo', ...PQ, { e: t < 30.6 ? 'alegre' : 'calmo', look: 0.4 * (1 - kl), queixo: 0.25 * ki * (1 - kl), ...Pd, armL: ESQ.armL, bendL: ESQ.bendL });
    if (t >= 31.03) pergNaMao(kl, roloD());
    if (t >= 30.78) segura('rolo', 'paulo', 1, maoW('paulo', 1), '#e8d4a4');
    _fechaRolo = { ativo: t >= 30.78 && t < 31.03, P: Rw };
  } else if (t < 35.2) {
    // ——— 15 · "'porque DELE, por meio dele e pra ele": Paulo de perto, a mão no peito; o rosto SE ERGUE em "dele" (33,17) e fica erguido; fala calmo ———
    _cena = '15 dele'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camA(32.6, 35.2);
    const ku = ease(t, 33.1, 33.6);
    P_('paulo', ...PQ, { e: fC(32.71, 35.05), look: 0, ergue: 0.3 * ku, ...segRolo }); _falam.push('paulo'); fechado();
  } else if (t < 36.9) {
    // ——— 16 · "são TODAS AS COISAS'.": o mundo inteiro visto do alto do penhasco: o vale, o rio, os campos, as árvores e o céu até o horizonte. Ninguém no quadro ———
    _cena = '16 coisas'; _foco = []; _alt = 0; _fora = true;
    amb('valeA'); scene.fog.near = COISAS_NEVOA[0]; scene.fog.far = COISAS_NEVOA[1]; scene.fog.color.set(COISAS_NEVOA_COR);   // [rev 2] névoa leve da cor do horizonte: o fim do chão (reto, inclinado: "maquete") some na distância
    camMove(t, 35.2, 36.9, COISAS_C[0], COISAS_C[1], COISAS_C[2], COISAS_C[3], 60);   // o vale ao longo do RIO (a câmera sobre ele: o rio entra pela borda de baixo e some na névoa)
    semCortadas(35.2, 36.9, COISAS_C, 60);   // [rev 2] nenhuma árvore cortada pela borda (regra 68)
    rochedoV().forEach(m => m.visible = false);   // [rev 2] sem o rochedo e o planalto: o vale inteiro até a névoa (a parede lia bloco solto na borda)
  } else {
    // ——— 17 · "e termina só deixando essa sensação no ar: 'a ele a GLÓRIA pra sempre. AMÉM.'": Paulo de frente, de corpo inteiro, a mão no peito e o rosto erguido; a
    //      casa ESCURECE devagar (37,2–39,4: a luz de Deus precisa de fundo escuro, regras 42/91) e o FEIXE de luz (o de 108/118) DESCE de fora do quadro sobre ele
    //      (39,6–40,6), a POÇA pousa nos pés e o HALO nasce quando a ponta passa a cabeça; em "glória" (40,65) ele sorri, e em "amém" (42,16) acena com a cabeça ———
    _cena = '17 gloria'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    const kd = TESTE === 'colunaTubo' ? 0 : ease(t, 37.2, 39.4); hemi.intensity *= 1 - ESCURO * kd; key.intensity *= 1 - ESCURO * kd; hemi.color.lerp(NOITE_C, kd); key.color.lerp(NOITE_C, kd);   // escurece para um laranja-tijolo FUNDO (com cor: nunca cinza)
    const al = [PQ[0], GLORIA_C[0], PQ[1]];   // [rev 1] a câmera mais ALTA olhando um pouco para baixo: o teto fora do quadro, menos chão morto, a poça à vista
    camMove(t, 36.9, DUR, pos(al, 4, GLORIA_C[1], GLORIA_C[2]), pos(al, 2, GLORIA_C[3], GLORIA_C[2]), al, al, 34);
    const ku = ease(t, 40.6, 41.0), ac = t > 42.2 && t < 42.65 ? 8 * Math.sin(Math.PI * (t - 42.2) / 0.45) : 0;
    P_('paulo', ...PQ, { e: t < 40.16 ? 'serenoN' : fA(40.16, 42.53), look: 0, ergue: 0.3 + 0.05 * ku, aceno: ac, ...segRolo }); if (t >= 40.16) _falam.push('paulo'); fechado();
    feixeSobre('paulo', FEIXE_T0, ...PQ); if (POCA_H.visible) { POCA_H.position.y = POCA_Y; POCA_H.position.x -= POCA_DX; POCA_H.scale.set(POCA_SX, 0.75, 1); POCA_H.material.opacity *= POCA_F; _pocaMede = true; }   /* [rev 2] mais estreita e um pouco à esquerda: não ilumina o pé da escrivaninha */   // [rev 1] a poça ACIMA do tapete (a 0,045 ela ficava DENTRO dele: não existia no render)
    if (_feixe) { const u = clamp((topoCartao('paulo').y - _feixe.ponta) / 1.2, 0, 1); contraluzDe('paulo', HALO_EXTRA * u * u * (3 - 2 * u)); }   // + o CONTRALUZ largo de 104 (peças alongadas atrás dos ombros): o halo mais forte (B7: ≥ 40 no pixel), no MESMO tempo do de feixeSobre (nunca antes de a ponta passar a cabeça)
  }
