  // ——— [108] ajudantes do quadro ———
  const ORA_B = { ...ikRamo(-1, 290, 540, -1), ...ikRamo(1, 310, 540, 1), ora: true };   // mãos postas ABAIXO da ponta da barba (W13 a ≥ 3% também nos planos abertos)
  const galera = (p = {}, base = {}) => { for (const k of ['vizinha', 'fiel', 'moco']) P_(k, ...RG[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'galera', ks: ['vizinha', 'fiel', 'moco'], n: 3, cabecas: true }; };
  // Paulo ESCREVENDO: a mão direita sobre a folha, em traços curtos (o alvo anda na folha; nada de letra: a folha fica em branco), a PENA na mão
  const escreveW = (tt, vel = 6) => PERG.localToWorld(V3(0.2 + 0.015 * Math.cos(tt * vel * 1.7), 0.05, 0.05 * Math.sin(tt * vel)));   // [rev 1] no pergaminho de lado (eixo local x = para a câmera)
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

  if (t < 2.70) {
    // ——— 01 · "Paulo tá ali na dele, apóstolo dos gentios,": a casa à noite; PAULO de pé ao lado da escrivaninha alta ESCREVE na folha em branco (o 01 de 108) ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    const al = [PQ[0] + 0.25, 1.2, PQ[1]];
    camMove(t, 0, 2.70, pos(al, 12, 5.0, 0.35), pos(al, 10, 4.8, 0.35), al, al, 36);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 6) }); penaNaMao();
  } else if (t < 5.10) {
    // ——— 02 · "fazendo o corre do ministério e honrando isso,": do outro lado e mais perto; escreve mais rápido (o corre); em "honrando" (4,22) a mão ESQUERDA DEITA no
    //      peito (PEITO_B, abaixo da ponta da barba: W13) e o rosto sorri, digno ———
    _cena = '02 corre'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    const al2 = [PQ[0] + 0.15, 1.2, PQ[1]];   // (sonda: de 20–30° e a 3,7 m o pergaminho fica INTEIRO no quadro e Paulo também)
    camMove(t, 2.70, 5.10, pos(al2, 20, 3.75, 0.05), pos(al2, 18, 3.7, 0.05), al2, al2, 34);
    const kp = lin(t, 4.15, 0.45), Pg = gesto(PEITO_B, kp);
    P_('paulo', ...PQ, { e: t < 4.35 ? 'serenoN' : 'alegre', look: 0.45, queixo: 0.3, ...escrevePose(t, 9), armL: Pg.armL, bendL: Pg.bendL }); penaNaMao();
  } else if (t < 7.06) {
    // ——— 03 · "sem largar o povo dele da cabeça.": mais aberto; a mão direita solta a pena, a esquerda continua no peito e ele OLHA para longe, para o lado (pensando
    //      no povo dele), o sorriso fica sereno ———
    _cena = '03 cabeca'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    closeA([PQ[0] + 0.15, PQ[1]], 5.10, 7.06, 14, 12, 6.4, 6.25, 1.1);
    const kf = ease(t, 5.25, 5.7), A = escrevePose(Math.min(t, 5.25), 9), Rr = reta(A, SOLTO_O, kf);
    const kl = ease(t, 5.8, 6.3);
    P_('paulo', ...PQ, { e: t < 5.55 ? 'alegre' : 'serenoN', look: lerp(0.45, -0.5, kl), queixo: 0.3 * (1 - kl) + 0.12 * kl, armL: PEITO_B.armL, bendL: PEITO_B.bendL, armR: Rr.armR, bendR: Rr.bendR });
    if (kf < 0.05) penaNaMao(); else penaPousada();
  } else if (t < 9.00) {
    // ——— 04 · "aí ele chega pros gentios e manda:": a rua de Roma; os TRÊS (a vizinha, o fiel e o moço: os gentios) conversam entre si e, em "chega" (7,36), viram
    //      o rosto para nós, atentos ———
    _cena = '04 gentios'; _foco = ['vizinha', 'fiel', 'moco']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.0, 0.5];
    camMove(t, 7.06, 9.0, pos(al, 0, 8.5, 0.6), pos(al, 0, 8.2, 0.6), al, al, 40);
    const kv = ease(t, 7.3, 7.75);
    galera({ vizinha: { look: 0.4 * (1 - kv) }, fiel: { look: -0.35 * (1 - kv) }, moco: { look: -0.4 * (1 - kv) } }, { ergue: 0.12 * kv });
  } else if (t < 11.90) {
    // ——— 05 · "'tô falando com vocês mesmo; eu faço isso com gosto,": Paulo de perto, a palma ESQUERDA para cima na direção de quem ouve (o "vocês": regra 58); em
    //      "gosto" (11,36) a fala vira sorriso aberto ———
    _cena = '05 voces'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada();
    closeA([PQ[0] + 0.15, PQ[1]], 9.0, 11.9, -16, -19, 5.0, 4.9, 1.15);
    P_('paulo', ...PQ, { e: t < 10.5 ? fC(9.02, 10.28) : fA(10.69, 11.74), look: 0, ...vai(FALA_E, ease(t, 9.3, 9.7)) }); _falam.push('paulo');
  } else if (t < 14.40) {
    // ——— 06 · "na esperança de provocar um ciúme no meu povo": a ESTRADA; o POVO de Paulo (o ancião e a mulher de véu); em "ciúme" (13,22) os dois viram o rosto para
    //      o lado (para onde está a festa dos gentios), curiosos ———
    _cena = '06 ciume'; _foco = ['povo1', 'povo2']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [(PV.povo1[0] + PV.povo2[0]) / 2, 1.0, 0.55];
    camMove(t, 11.9, 14.4, pos(al, -6, 7.3, 0.35), pos(al, -5, 7.0, 0.35), al, al, 38);
    const kc = ease(t, 13.1, 13.55);
    povo({ povo1: { look: 0.5 * kc }, povo2: { look: 0.45 * kc } }, { e: t < 13.3 ? 'serenoN' : 'perplexo' });
  } else if (t < 15.70) {
    // ——— 07 · "e salvar alguns.": o ancião de perto; em "salvar" (14,48) a LUZ quente cresce ATRÁS dele e ele se vira para nós com um sorriso calmo ———
    _cena = '07 salvar'; _foco = ['povo1']; _alt = 0.40; _fora = true;
    amb('estrada');
    closeA(PV.povo1, 14.4, 15.7, 8, 6, 3.1, 2.95, 1.35);
    const kv = ease(t, 14.6, 15.0);
    P_('povo1', ...PV.povo1, { e: t < 14.75 ? 'perplexo' : t < 15.1 ? 'serenoN' : 'alegre', look: 0.5 * (1 - kv) });
    luzAtras('povo1', ease(t, 14.5, 15.15));
  } else if (t < 18.00) {
    // ——— 08 · "e ele solta a comparação que pega forte:": Paulo de perto, calmo; em "forte" (17,22) ele acena firme com a cabeça (sem raiva) ———
    _cena = '08 solta'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada();
    closeA([PQ[0] + 0.15, PQ[1]], 15.7, 18.0, -8, -6, 4.45, 4.35, 1.15);
    const ac = t > 17.25 && t < 17.75 ? 9 * Math.sin(Math.PI * (t - 17.25) / 0.5) : 0;
    P_('paulo', ...PQ, { e: fC(15.9, 17.72), look: 0, aceno: ac }); _falam.push('paulo');
  } else if (t < 19.12) {
    // ——— 09 · "'se a rejeição deles": a estrada; os dois do povo BALANÇAM a cabeça ("não") e viram o rosto para o outro lado (recusa sem gesto hostil) ———
    _cena = '09 rejeicao'; _foco = ['povo1', 'povo2']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [(PV.povo1[0] + PV.povo2[0]) / 2, 1.0, 0.55];
    camAt(pos(al, 9, 7.6, 0.4), al, 38);
    const ng = t > 18.25 && t < 19.05 ? 7 * Math.sin((t - 18.25) * 9.7) : 0, kv = ease(t, 18.3, 18.75);
    povo({ povo1: { look: -0.5 * kv, nega: ng }, povo2: { look: -0.45 * kv, nega: -ng } }, { e: 'perplexo', queixo: 0.1 * kv });
  } else if (t < 21.00) {
    // ——— 10 · "virou reconciliação pro mundo,": a rua de Roma; em "reconciliação" (19,42) a LUZ nasce ATRÁS de cada um dos três e eles sorriem, a vizinha e o moço
    //      viram o rosto para o fiel no meio ———
    _cena = '10 reconciliacao'; _foco = ['vizinha', 'fiel', 'moco']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.6, 0.5];
    camMove(t, 19.12, 21.0, pos(al, 7, 7.7, -0.5), pos(al, 8, 7.5, -0.5), al, al, 40);
    const kl = ease(t, 19.4, 20.0), kv = ease(t, 19.5, 19.9);
    galera({ vizinha: { look: 0.4 * kv }, moco: { look: -0.4 * kv } }, { e: t < 19.6 ? 'serenoN' : 'alegre', ergue: 0.12 });
    for (const k of ['vizinha', 'fiel', 'moco']) luzAtras(k, kl);
    if (t > 20.05) _luzTodos = ['vizinha', 'fiel', 'moco'];
  } else if (t < 22.70) {
    // ——— 11 · "imagina a reintegração…": a estrada, câmera FIXA; os dois do povo VOLTAM andando para a direita (≥ 1/3 da largura) e sorriem em "reintegração" (21,48) ———
    _cena = '11 reintegracao'; _foco = ['povo1', 'povo2']; _alt = 0.25; _fora = true;
    amb('estrada');
    const x0 = PV.povo1[0] - 1.1, al = [x0 + 0.05, 1.0, 0.55];
    camAt(pos(al, 0, 8.2, 0.45), al, 38);
    const k = clamp((t - 21.1) / 1.5), dx = 1.1 * k, ps = k > 0 && k < 1 ? passo(t, 6.8) : {}, ps2 = k > 0 && k < 1 ? passo(t, 6.8, 1.3) : {};
    for (const [kk, x, pp] of [['povo1', x0 + dx, ps], ['povo2', x0 - 1.0 + dx, ps2]]) P_(kk, x, 0.55, { e: t < 21.6 ? 'serenoN' : 'alegre', ergue: 0.12, ...pp });
    _grupo = { nome: 'povo', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 24.60) {
    // ——— 12 · "é tipo vida saindo da morte.": INSERT no vasinho da escrivaninha de Paulo (ninguém no quadro): a LUZ desce de fora do quadro, de cima (22,85) e em "vida"
    //      (23,06) o broto SECO e tombado se ENDIREITA, fica VERDE e CRESCE ———
    _cena = '12 vida'; _foco = []; _alt = 0; _fora = false; _insert = true;
    amb('paulo'); casaLuz(); penaPousada(); CHAMA2.visible = false; LAMPA2.visible = false;   // [rev 2] SEM a lamparina no insert (o brilho dela atrás do vaso e a chama cortada liam "fogo ao lado do vaso" e confundiam com a luz que desce)
    hemi.intensity *= 0.85; key.intensity *= 0.85;   // de perto a parede quente enche o quadro: a luz da casa 15% mais baixa (os cortes 11 → 12 → 13 ficam a ≤ 20 de brilho)   // [rev] de perto a parede quente enche o quadro: a mesma luz da casa 20% mais baixa (o corte 11 → 12 → 13 não salta > 30 de brilho)
    // [rev 1 do revisor] de PERTO (d 0,8 → 0,75, um pouco de cima, yaw −15°): o broto em escala ~1 ocupa ≥ 17% da altura sem ser inflado; o pergaminho fica FORA do quadro;
    //   a LUZ desce de fora do quadro e a parte plena dela POUSA no vaso (a terra) ANTES de "vida" (22,80–23,05) e lá fica (regra 50: B6)
    const C12 = [0.2, 0.2, 0.8, 0.75];   // [alvo y, dy, d0, d1]: a lamparina fica FORA (só a ponta da chama, embaixo)
    const al = [BROTO2.position.x + 0.03, ESCR_H + C12[0], BROTO2.position.z - 0.05];
    camMove(t, 22.7, 24.6, pos(al, -15, C12[2], C12[1]), pos(al, -15, C12[3], C12[1]), al, al, 34);
    const kr = ease(t, 22.8, 23.05) * (1 - ease(t, 24.25, 24.6)), Pb = BROTO2.position.clone(), Vc = cam.position.clone().sub(Pb).setY(0).normalize();
    raioSobre(Pb.clone().addScaledVector(Vc, 0.1).add(V3(0, -RAIO_PLENO + 0.01, 0)), 0.45 * kr); if (RAIO.visible) { RAIO.scale.set(0.5, 1, 1);   /* fino (o raio largo da 108 levava o quadro a brilho 194); 0,45: a terra sob ele soma +51 de luminância (B6b ≥ 40) */ RAIO.updateMatrixWorld(true); const alvo = Pb.clone().addScaledVector(Vc, 0.1).add(V3(0, 0.012, 0)); RAIO.position.add(alvo.sub(RAIO.localToWorld(V3(0, RAIO_PLENO, 0)))); RAIO.updateMatrixWorld(true); }   /* a ponta PLENA exatamente na terra, 10 cm à frente do eixo (desconta a inclinação do raio) */   // a ponta PLENA do raio na terra do vaso, 10 cm à frente do eixo (o vaso não a tapa)
    _raioAlvo = { desde: 23.06, ate: 24.25 };   // e se apaga junto com o plano (24,25–24,6): o corte para o 13 não salta > 30 de brilho
    const kb = ease(t, 23.06, 24.0); brotoVida(kb);
    _obj = ['broto', [BROTO2]]; _objMin = 0.10;
    const ponta = () => BROTO2.localToWorld(V3(0, 0.1, 0));
    { brotoVida(0); const P0 = ponta(); brotoVida(kb); _brotoReg = { kb }; _transf = { nome: 'broto', objs: [BROTO2], P0, P: ponta(), naPalavra: t >= 23.06 && t <= 23.46, fim: t >= 24.3 }; }
  } else if (t < 26.50) {
    // ——— 13 · "só que ele não deixa ninguém se achar:": Paulo, mais aberto; em "não deixa ninguém" BALANÇA a cabeça (sem raiva) — o broto já verde no vasinho ———
    _cena = '13 ninguem'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada();
    closeA([PQ[0] + 0.15, PQ[1]], 24.6, 26.5, 14, 12, 6.4, 6.25, 1.1);
    const ng = t > 25.1 && t < 26.1 ? 7 * Math.sin((t - 25.1) * 9.7) : 0;
    P_('paulo', ...PQ, { e: fC(24.75, 26.3), look: 0, nega: ng }); _falam.push('paulo');
  } else if (t < 28.75) {
    // ——— 14 · "'vocês antes eram desobedientes,": a rua de Roma (antes da luz); em "desobedientes" (27,7) os três BAIXAM a cabeça, tristes ———
    _cena = '14 desobedientes'; _foco = ['vizinha', 'fiel', 'moco']; _alt = 0.25; _fora = true;
    amb('roma', 'romaN', ease(t, 27.5, 28.5));   // [rev] em "desobedientes" a rua ESCURECE (o mesmo encoberto do "preso" no 22): o "antes" sem luz, e o corte para a tarde do 15 não salta > 30 de brilho
    const al = [AX, 1.0, 0.5];
    camMove(t, 26.5, 28.75, pos(al, 0, 7.6, 0.6), pos(al, 0, 8.4, 0.6), al, al, 40);   // [rev] RECUA (o "antes", tristes): o fiel sai do 14 menor e o 15 entra com ele ≥ 15% maior (sem JUMP CUT)
    const kb = ease(t, 27.6, 28.05);
    galera({}, { e: t < 27.7 ? 'serenoN' : 'abatido', queixo: 0.3 * kb });
  } else if (t < 32.45) {
    // ——— 15 · "e agora receberam misericórdia por causa da desobediência deles;": o FIEL na rua; o FEIXE de luz DESCE de fora do quadro até ele (28,85–29,85),
    //      em "receberam" (29,2) as mãos se abrem em CONCHA, em "misericórdia" (29,98) o rosto se ergue e sorri ———
    _cena = '15 receberam'; _foco = ['fiel']; _alt = 0.25; _fora = true;
    amb('tarde');   // o lugar e a luz do feixe aprovado (o 18 de 108: o fiel na estrada, fim de tarde); o 18 da 118 repete a MESMA imagem com o ancião ("também")
    const al = [FE[0], 1.0, FE[1]];
    camMove(t, 28.75, 32.45, pos(al, 8, 7.0, 0.6), pos(al, 6, 6.8, 0.6), al, al, 38);
    const kc = lin(t, 29.15, 0.45), ku = ease(t, 29.2, 29.65);   // o rosto se ergue em "receberam" (antes de a ponta do feixe passar os ombros, como o ergue do 18 de 108)
    P_('fiel', ...FE, { e: t < 28.9 ? 'abatido' : t < 30.05 ? 'serenoN' : 'alegre', queixo: 0.3 * (1 - ku), ergue: 0.3 * ku, ...angMix(SOLTO_O, CONCHA_B, kc), concha: kc > 0.5 });
    feixeSobre('fiel', 28.85, ...FE);
    if (t >= 29.9) _recebe = { k: 'fiel' };
  } else if (t < 34.70) {
    // ——— 16 · "e agora eles tão desobedientes pra,": a estrada sob o céu encoberto; os dois do povo baixam a cabeça e viram o rosto para longe ———
    _cena = '16 eles'; _foco = ['povo1', 'povo2']; _alt = 0.25; _fora = true;
    amb('estradaN');
    const al = [(PV.povo1[0] + PV.povo2[0]) / 2, 1.0, 0.55];
    camMove(t, 32.45, 34.7, pos(al, 10, 7.8, 0.5), pos(al, 9, 7.6, 0.5), al, al, 38);
    const kv = ease(t, 33.3, 33.75);
    povo({ povo1: { look: -0.45 * kv }, povo2: { look: -0.4 * kv } }, { e: 'abatido', queixo: 0.15 + 0.15 * kv });
  } else if (t < 36.45) {
    // ——— 17 · "pela misericórdia dada a vocês,": a rua de Roma; a LUZ continua atrás dos três; o fiel com as mãos em concha, os outros dois de mãos postas, sorrindo ———
    _cena = '17 dada'; _foco = ['vizinha', 'fiel', 'moco']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.6, 0.5];
    camMove(t, 34.7, 36.45, pos(al, 8, 7.3, -0.5), pos(al, 7, 7.1, -0.5), al, al, 40);
    galera({ vizinha: { ...ORA_B }, moco: { ...ORA_B }, fiel: { ...CONCHA_B } }, { e: 'alegre', ergue: 0.15 });
    for (const k of ['vizinha', 'fiel', 'moco']) luzAtras(k, 1);
    _luzTodos = ['vizinha', 'fiel', 'moco'];
  } else if (t < 38.65) {
    // ——— 18 · "também receberem misericórdia.": o ANCIÃO do povo, sozinho; o MESMO feixe desce sobre ele (36,55–37,55); em "receberem" (36,86) as mãos em CONCHA e em
    //      "misericórdia" (37,44) o rosto se ergue e sorri ———
    _cena = '18 receberem'; _foco = ['povo1']; _alt = 0.25; _fora = true;
    amb('tarde');
    const al = [PV.povo1[0], 1.0, PV.povo1[1]];
    camMove(t, 36.45, 38.65, pos(al, 8, 7.0, 0.6), pos(al, 6, 6.8, 0.6), al, al, 38);
    const kc = lin(t, 36.85, 0.45), ku = ease(t, 36.86, 37.3);
    P_('povo1', ...PV.povo1, { e: t < 36.6 ? 'abatido' : t < 37.75 ? 'serenoN' : 'alegre', queixo: 0.3 * (1 - ku), ergue: 0.3 * ku, look: 0.45 * (1 - ease(t, 36.5, 36.9)), ...angMix(SOLTO_O, CONCHA_B, kc), concha: kc > 0.5 });
    feixeSobre('povo1', 36.55, ...PV.povo1);
    if (t >= 37.6) _recebe = { k: 'povo1' };
  } else if (t < 40.85) {
    // ——— 19 · "e ele crava, bem direto:": Paulo de perto, firme e calmo (sem raiva); acena com a cabeça em "crava" (39,14) e em "direto" (40,12) ———
    _cena = '19 crava'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina(); penaPousada();
    closeA([PQ[0] + 0.15, PQ[1]], 38.65, 40.85, -16, -19, 5.0, 4.9, 1.15);
    const ac = (t > 39.2 && t < 39.65 ? 9 * Math.sin(Math.PI * (t - 39.2) / 0.45) : 0) + (t > 40.15 && t < 40.6 ? 9 * Math.sin(Math.PI * (t - 40.15) / 0.45) : 0);
    P_('paulo', ...PQ, { e: fC(38.95, 40.62), look: 0, aceno: ac }); _falam.push('paulo');
  } else if (t < 44.25) {
    // ——— 20 · "os dons e o chamado de Deus são irrevogáveis.": a estrada, câmera FIXA; os dois do povo com a LUZ atrás; a TEMPESTADE passa por trás, da esquerda para a
    //      direita, e SAI do quadro em "irrevogáveis" (42,74): a luz FICA ———
    _cena = '20 irrevogaveis'; _foco = ['povo1', 'povo2']; _alt = 0.25; _fora = true;
    amb('estrada');
    const al = [(PV.povo1[0] + PV.povo2[0]) / 2, 1.0, 0.55];
    camAt(pos(al, -8, 7.8, 0.6), al, 38);
    ceuTemp(al[0] + 3 + 2.5 * (t - 43.17), 0.6, 1, 7.1);   // [rev 2] passa a 2,5 m/s, centrada em 43,17: INTEIRA no céu durante todo "irrevogáveis" (42,74–43,6); a 7,1 m o topo do quadro continua azul (céu ≥ 50)   // [rev] a nuvem MENOR (0,6): inteira ela cobria a faixa de cima e o céu ficava CINZA (max−min 20–23) em 42,2; mais alta ou mais baixa, sumia do quadro ou chovia nas cabeças
    povo({}, { e: t < 42.8 ? 'serenoN' : 'alegre', ergue: 0.15 });
    for (const k of ['povo1', 'povo2']) luzAtras(k, 1);
    _luzEmVolta = { k: 'povo1' }; _luzTodos = ['povo1', 'povo2'];
  } else if (t < 45.94) {
    // ——— 21 · "no fim, Paulo fecha dizendo": Paulo, a mão no rolo da direita, FECHA o pergaminho em "fecha" (45,08–45,77) e o ergue na mão (o 19 de 108) ———
    _cena = '21 fecha'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    amb('paulo'); casaLuz(); lamparina();
    const al = [PQ[0] + 0.15, 1.15, PQ[1] + 0.15];
    camMove(t, 44.25, 45.94, cAng(al, 11, 3.5, 24), cAng(al, 10, 3.4, 24), al, al, 38);
    const ka = ease(t, 45.08, 45.77); pergaminho(1 - 0.82 * ka); _obj = ['pergaminho', [PERG]]; _objMin = 0.10;
    const Rw = roloD().add(V3(0, 0.05, 0)), ki = ease(t, 44.72, 45.02), kl = ease(t, 45.27, 45.77);
    const NO = { ...SOLTO_O, ...maoNoB('paulo', 1, Rw) }, MID = { ...SOLTO_O, ...ikRamo(1, 450, 600, -1) }, P1 = ki < 0.5 ? reta(SOLTO_O, MID, 2 * ki) : reta(MID, NO, 2 * ki - 1),
      P2 = reta(NO, SEGURA_R, kl);
    P_('paulo', ...PQ, { e: 'calmo', look: 0.4 * (1 - kl), queixo: 0.25 * ki * (1 - kl), ...(t < 45.27 ? P1 : P2) });
    penaPousada();
    if (t >= 45.27) { const P0 = roloD(); pergNaMao(kl, P0); }
    if (t >= 45.02) segura('rolo', 'paulo', 1, maoW('paulo', 1), '#e8d4a4');
    _fechaRolo = { ativo: t >= 45.02 && t < 45.27, P: Rw };
  } else {
    // ——— 22 · "que Deus deixou todo mundo preso nessa desobediência por um tempo, justamente pra poder ter misericórdia de todo mundo — e isso dá uma baixada no ego
    //      geral.": TODO MUNDO junto na rua de Roma (o ANCIÃO do povo no meio dos dois gentios); a luz ESFRIA e escurece (46,1–47,0) e em "preso" (47,0) as cabeças
    //      BAIXAM; a luz volta (48,9–49,9), as cabeças sobem e em "misericórdia" (50,32) a LUZ nasce ATRÁS DE CADA UM e todos sorriem; em "baixada" (52,6) todos baixam a
    //      cabeça de novo, agora com um sorriso humilde (a "ternura": o olhar para baixo) ———
    _cena = '22 todos'; _foco = [...MEIO5]; _alt = 0.25; _fora = true;
    const kn = lerp(0.3, 1, ease(t, 46.1, 47.0)) * (1 - ease(t, 48.9, 49.9)); amb('roma', 'romaN', kn);   // [rev 2] já entra 30% encoberta ("deixou todo mundo preso"): o corte 21 → 22 cai de 29 para 23 de brilho
    const al = [AX, 1.0, 0.5];
    { const A = pos(al, 0, 7.8, 0.8), B = pos(al, 0, 7.9, 2.3), B2 = pos(al, 0, 7.85, 2.2), C = pos(al, 0, 7.6, 0.7), D = pos(al, 0, 7.4, 0.6);   // [rev 1] a câmera SOBE em "preso" (de cima: o peso sobre eles), DESCE na volta da luz e se APROXIMA em "baixada"
      if (t < 47.4) camMove(t, 45.94, 47.4, A, B, al, al, 40); else if (t < 49.6) camMove(t, 47.4, 49.6, B, B2, al, al, 40); else if (t < 51.0) camMove(t, 49.6, 51.0, B2, C, al, al, 40); else camMove(t, 51.0, DUR, C, D, al, al, 40); }
    const kb = ease(t, 46.9, 47.35) * (1 - ease(t, 49.2, 49.7)), kl = ease(t, 50.25, 50.9), kh = ease(t, 52.5, 52.95);
    todos({}, { e: t < 47.0 ? 'serenoN' : t < 49.5 ? 'abatido' : t < 50.4 ? 'serenoN' : t < 52.55 ? 'alegre' : 'ternura', queixo: 0.3 * kb + 0.3 * kh, ergue: 0.15 * kl * (1 - kh) });
    for (const k of TODOS) luzAtras(k, kl);
    if (t > 50.95) _luzTodos = [...TODOS];
  }
