  if (t < 4.56) {
    // ——— 01 · "jesus tá tentando ficar na dele depois que fica sabendo da morte do joão batista,": Jesus SOZINHO na beira do lago (o barco amarrado atrás), triste,
    //      a cabeça baixa; nada da morte se mostra (só o luto no rosto) ———
    _cena = '01 luto'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    BARCO.visible = true; BARCO.position.set(XB + 1.3, BARCO_Y, SH - 1.4); BARCO.rotation.set(0, 0, 0);
    const JB = [XB - 0.5, SH + 1.1];
    closeA(JB, 0, 4.56, 14, 10, 3.6, 3.25, 1.3, 34);
    P_('jesus', ...JB, { e: 'sad', look: -0.25, queixo: 0.45 * ease(t, 0.6, 1.3) * (1 - 0.6 * ease(t, 3.7, 4.3)) });
  } else if (t < 9.00) {
    // ——— 02 · "aí ele pega um barco e vai pra um lugar deserto, bem longe de cidade.": câmera FIXA na margem; o barco sai para a DIREITA (≥ 1/3 da largura: regra 38),
    //      Pedro rema; a cidade de muralha fica para trás, à esquerda, do outro lado da água ———
    _cena = '02 barco'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'parte';
    amb('lago');
    const bx = XB - 0.9 + 1.55 * clamp((t - 4.56) / 4.44), bz = SH - 4.2;
    BARCO.visible = true; BARCO.position.set(bx, BARCO_Y + 0.02 * Math.sin(t * 2.1), bz); BARCO.rotation.set(0, 0, 0.012 * Math.sin(t * 1.7));
    const al = [XB - 0.1, 1.15, bz]; camAt(pos(al, 0, 11.0, 0.45), al, 34);
    P_('jesus', bx + 0.35, bz + 0.1, { e: 'sad', look: 0.5, cabeca: 4 }, DECK_Y);
    P_('d1', bx - 0.55, bz + 0.05, { e: 'serenoN', look: 0.4, remo: -0.35 + 0.25 * Math.sin(t * 2.6), ...ikBaixo(-1, 234, 684), ...ikBaixo(1, 366, 684) }, DECK_Y);
    const P = cards.jesus.m.position; _partida = { jesus: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 12.20) {
    // ——— 03 · "só que do nada a galera descobre e vai seguindo a pé,": a TRILHA da margem; câmera FIXA; quatro do povo andam para a DIREITA (a mesma direção do barco:
    //      regra 104), o barco pequeno lá longe na água ———
    _cena = '03 a pe'; _foco = []; _alt = 0;
    amb('lago');
    const al = [XT + 0.2, 0.95, -3.0]; camAt(pos(al, 0, 20.0, 1.6), al, 34);
    BARCO.visible = true; BARCO.position.set(XT + 2.0 + 0.6 * (t - 9.0), BARCO_Y, SH - 30); BARCO.rotation.set(0, 0, 0);
    const AND = { f1: [-2.1, -3.0], f3: [-1.2, -2.7], f7: [-0.3, -3.1], f9: [0.6, -2.8] };
    _grupo = { nome: 'galera', ks: Object.keys(AND), n: 3, cabecas: true };
    const xa = tt => 0.6 * (tt - 9.0);
    for (const [i, k] of Object.keys(AND).entries()) P_(k, XT + AND[k][0] + xa(t), AND[k][1], { e: 'alegre', look: 0.5, cabeca: 4, ...passo(t, 6.0, i * 1.3) });
