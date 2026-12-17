  // ═════════ [116] os PLANOS (tempos CONFERIDOS no áudio: JSON + 2º Whisper + silêncios; ver partes/gerar_keys.py) ═════════
  for (const k of ['rico', 'pobre']) PEDESTAL[k].visible = false; PAES_C.forEach(G => G.visible = false); FUNDO_V.visible = false;
  for (const A of [LUA_PE, ...COROA, ...LUAS3, DRAGAO, BEBE_A]) A.m.visible = false; NUV_DRAGAO.visible = true;
  NUV_PISO.forEach((g, i) => { g.position.y = NUV_PISO_Y[i]; g.updateMatrixWorld(); }); _semSombra = {}; _barriga = {}; _donos = []; CESTO_E.m.userData.chao = false; CESTO_H.m.userData.chao = false; SOMBRA_CE.visible = false; CESTO_E.m.material.opacity = 1; CESTO_H.m.material.opacity = 1; CESTO_H.m.renderOrder = 2; _faiscas = []; _feixe = null; _feixeP = null; _sinal = null; _dragao = null; _bebeSobe = null; _saudacao = null; _ped = null; _enche = null; _vazias = null; _ouveI = null; _visao = false; _luzDeus = false;
  const sol = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  if (t < 3.95) {
    // ——— 01 · "maria tá na dela, grávida, e do nada se levanta e vai apressada": no pátio de casa em Nazaré, Maria ORA de joelhos (câmera ALTA em 3/4, as solas à mostra:
    //      regras 1/53/57), a barriga de grávida discreta (o desenho de 019/078); em "levanta" (2,55–2,95) fica de pé (0,4 s animado: regra 2) e, em "vai apressada"
    //      (3,0), sai andando para a DIREITA ———
    _cena = '01 levanta'; _foco = ['maria']; _alt = 0.25; _prot = 'maria';
    amb('naz');
    const al = [M_NAZ[0] + 0.1, 0.75, M_NAZ[1]]; camAt(pos(al, -24, 3.1, 2.45), al, 36);   // ≥ 35° de cima (regras 1/57)
    const kl = ease(t, 2.55, 2.95), kw = clamp((t - 3.05) / 0.45), x = M_NAZ[0] + 0.25 * kw;   // passo a 0,56 m/s (≥ 0,5: nunca passo parado), depois para
    const kj = ease(t, 2.40, 2.62);   // as mãos se SOLTAM (JUNTA ao contrário: o cotovelo sempre por fora e abaixo, regra 197) ainda de joelhos, ANTES de levantar
    P_('maria', x, M_NAZ[1], { e: t < 2.5 ? 'serenoN' : 'alegre', look: lerp(0, 0.5, kl), queixo: 0.25 * (1 - kl), ajoelhado: 1 - kl, solas: 'e', barriga: true, ...(kj <= 0 ? ORA_B : kj < 1 ? JUNTA(1 - kj) : barK(SOLTO_O, BARRIGA_D, ease(t, 3.0, 3.4))), ...(kw > 0 && kw < 1 ? passo(t, 9.5) : {}) });
    _ajoelha = null; _partida = null;
  } else if (t < 5.62) {
    // ——— 02a · "pras montanhas,": câmera FIXA no monte; Maria atravessa da ESQUERDA para a DIREITA, depressa (regras 10/38/104), os morros e as oliveiras atrás ———
    _cena = '02a montanhas'; _foco = ['maria']; _alt = 0.25;
    amb('monte');
    const al = [MP[0], 0.95, MP[1]]; camAt(pos(al, 0, 6.0, 0.35), al, 38);
    const q = clamp((t - 3.95) / 1.67), x = MP[0] - 0.6 + 1.2 * q;
    P_('maria', x, MP[1], { e: 'alegre', look: 0.45, barriga: true, ...BARRIGA_D, ...passo(t, 9.5) });   // [revisão v117 r2 · 6] uma mão na barriga, a outra solta
    _partida = { maria: proj(x, 1.0, MP[1])[0] };
  } else if (t < 6.82) {
    // ——— 02b · "pra casa de zacarias, ver isabel.": a casa de Zacarias nas montanhas; Isabel (idosa, grávida) na frente de casa ———
    _cena = '02b casa'; _foco = ['isabel']; _alt = 0.25;
    amb('zac');
    const al = [I0[0] - 0.1, 1.0, I0[1]]; camMove(t, 5.62, 6.82, pos(al, 22, 4.2, 0.4), pos(al, 20, 4.0, 0.4), al, al, 36);   // mais perto e de lado: o 03 (o par, de frente) não é jump cut
    P_('isabel', ...I0, { e: 'serenoN', look: 0.5, queixo: 0.25, barriga: true });
  } else if (t < 8.64) {
    // ——— 03 · "ela entra e solta um 'oi',": o pátio; Maria ENTRA pela esquerda e para diante de Isabel (de costas para a voz, olhando para a direita); em "oi" (8,25)
    //      a palma ESQUERDA... não: a palma DIREITA para CIMA, estendida para Isabel (regras 58/75), sorrindo, a boca aberta (fala alegre) ———
    _cena = '03 oi'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2 - 0.04, 1.0, (M1[1] + I0[1]) / 2]; camAt(pos(al, -4, 7.0, 0.3), al, 36);   // a porta da casa FORA do quadro inteira (regra 68)
    const q = clamp((t - 6.82) / 0.4), x = M1[0] - 0.22 * (1 - q), anda = q < 1;   // [revisão v117 · 8 / r2 · 9] ENTRA a passos largos, já um pouco DENTRO do quadro no 1º quadro (não encosta na borda)
    _entra = { ks: ['maria'], ate: 7.27 }; if (!dentroX('maria', x, M1[1])) _foco = ['isabel'];   // ENTRA no pátio já dentro do quadro (a CITA de 7,0), a 0,56 m/s
    const ko = ease(t, 7.95, 8.25);
    P_('maria', x, M1[1], { e: t < 8.0 ? 'alegre' : sol(8.05, 8.6), look: 0.5, barriga: true, ...(anda ? passo(t, 8) : {}), ...viaSolto(BARRIGA_D, OI_D, ko) });   // [r2 · 6] chega com a mão na barriga (a pose do 02a: regra 81)
    P_('isabel', ...I0, { e: 'serenoN', look: 0.55, queixo: 0.25, barriga: true });
    _falam.push('maria');
  } else if (t < 10.86) {
    // ——— 04 · "e assim que isabel ouve a voz…": Isabel de perto; em "ouve" (9,87) VIRA a cabeça e as pupilas para a ESQUERDA (para Maria: regra 131), o rosto se abre ———
    _cena = '04 ouve'; _foco = ['isabel']; _alt = 0.40; _prot = 'isabel';
    amb('zacC');
    closeA(I0, 8.64, 10.86, -10, -7, 2.9, 2.75, 1.32, 34, -0.04);
    const ko = ease(t, 9.75, 10.2);
    P_('isabel', ...I0, { e: t < 10.0 ? 'serenoN' : 'surprised', look: lerp(0.55, -0.55, ko), cabeca: -5 * ko, queixo: 0.25 * (1 - ko), barriga: true });
    _olhar = { k: 'isabel', lado: -1, a: 9.7, b: 10.25 }; _ouveI = { k: 'isabel', desde: 10.3 };
  } else if (t < 12.32) {
    // ——— 05 · "o bebê dela salta no ventre": Isabel em plano médio (a barriga inteira à vista); em "salta" (11,45) a mão DIREITA vai à barriga, um pulinho de alegria
    //      do corpo e FAGULHAS quentes saem de TRÁS da barriga, pelas bordas (nunca por cima: regras 13/198) ———
    _cena = '05 salta'; _foco = ['isabel']; _alt = 0.25;
    amb('zac');
    const al = [I0[0], 0.95, I0[1]]; camMove(t, 10.86, 12.32, pos(al, 10, 3.9, 0.1), pos(al, 9, 3.75, 0.1), al, al, 36);
    const kb = ease(t, 11.15, 11.45), pulo = t > 11.45 && t < 11.75 ? 0.018 * Math.sin(Math.PI * (t - 11.45) / 0.3) : 0;
    P_('isabel', ...I0, { e: t < 11.4 ? 'surprised' : 'alegre', look: -0.55, cabeca: -5, barriga: true, bob: pulo, ...barK(SOLTO_O, BARRIGA_D, kb) });
    fagulhas('isabel', t, 11.47);
    _obj = ['barriga de isabel', () => { const a = poseCartao('isabel', 300, 552), b = poseCartao('isabel', 300, 768); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }]; _objMin = 0.10;
  } else if (t < 15.62) {
    // ——— 06 · "e isabel fica cheia do Espírito, tipo tomada mesmo.": mais aberto e de BAIXO (o céu azul atrás dela: regra 91); o FEIXE de 108 desce de fora do quadro
    //      até ela (12,6–13,1: "cheia"), a POÇA pousa depois; o halo nasce quando a ponta passa a cabeça; em "Espírito" (13,6) ela ERGUE o rosto (as pupilas no centro:
    //      regra 71) e abre as mãos, palmas para cima, à altura do peito (cada uma do seu lado: regra 85) ———
    _cena = '06 cheia'; _foco = ['isabel']; _alt = 0.25; _luzDeus = true;
    amb('zac');
    const al = [I0[0], 1.25, I0[1]]; camMove(t, 12.32, 15.62, pos(al, 16, 5.2, -0.62), pos(al, 13, 5.0, -0.62), al, al, 40);
    const ku = ease(t, 13.45, 13.85), ka = ease(t, 13.55, 14.05);
    P_('isabel', ...I0, { e: t < 13.0 ? 'alegre' : 'alegre', look: lerp(-0.3, 0, ku), ergue: 0.7 * ku, barriga: true, ...(t < 14.9 ? viaSolto(BARRIGA_D, ABRE_A, ka) : reta(ABRE_A, SOLTO_O, ease(t, 14.9, 15.4))), ...(ka > 0.5 && t < 15.15 ? { concha: true } : {}) });   // as mãos descem antes do corte (o 07 começa com elas soltas: regra 81)
    { const kd = ease(t, 12.55, 13.1), kp = ease(t, 13.05, 13.45); feixeDesce('isabel', FEIXE_O, kd);
      POCA_H.position.set(I0[0], 0.045, I0[1] + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
      const u = _feixe ? clamp((topoCartao('isabel').y - _feixe.ponta) / 1.2, 0, 1) : 0, kh = u * u * (3 - 2 * u); brilha('isabel', 0.6 * kh); luzAtras('isabel', 0.6 * kh); }
  } else if (t < 18.42) {
    // ——— 07 · "isabel já manda alto: 'bendita é você,": as duas (Isabel à direita); Isabel fala ALTO e alegre; em "você" (17,8) a palma ESQUERDA para cima, estendida para Maria ———
    _cena = '07 bendita'; _foco = ['isabel', 'maria']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2, 1.0, (M1[1] + I0[1]) / 2]; camMove(t, 15.62, 18.42, pos(al, -16, 6.3, 0.3), pos(al, -14, 6.1, 0.3), al, al, 36);
    const kp = ease(t, 17.3, 17.75);
    P_('isabel', ...I0, { e: sol(15.7, 18.4), look: -0.55, cabeca: -4, barriga: true, ...reta(SOLTO_O, TU_I, kp) });
    P_('maria', ...M1, { e: 'alegre', look: 0.5, queixo: 0.15, barriga: true });
    _falam.push('isabel');
  } else if (t < 20.42) {
    // ——— 08 · "e bendito o fruto do seu ventre…": Maria em plano médio; em "fruto" (18,6) a mão DIREITA pousa na barriga e ela olha para ela com ternura ———
    _cena = '08 fruto'; _foco = ['maria']; _alt = 0.25;
    amb('zac');
    const al = [M1[0], 1.0, M1[1]]; camMove(t, 18.42, 20.42, pos(al, -6, 3.6, 0.15), pos(al, -4, 3.45, 0.15), al, al, 36);
    const kb = ease(t, 18.35, 18.75);
    P_('maria', ...M1, { e: t < 18.7 ? 'alegre' : 'ternura', look: 0.15, queixo: 0.15 + 0.2 * kb, barriga: true, ...barK(SOLTO_O, BARRIGA_D, kb) });
    _obj = ['barriga de maria', () => { const a = poseCartao('maria', 300, 552), b = poseCartao('maria', 300, 768); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }]; _objMin = 0.10;
  } else if (t < 23.27) {
    // ——— 09 · "pera, como é que a mãe do meu Senhor vem até mim?": as duas do outro lado (Isabel à direita, mais perto); Isabel maravilhada; em "mãe do meu Senhor"
    //      (21,5) a palma para cima para Maria; em "mim" (22,7) a mão DEITADA no peito (regra 183) ———
    _cena = '09 mae'; _foco = ['isabel', 'maria']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2 + 0.03, 1.05, (M1[1] + I0[1]) / 2]; camMove(t, 20.42, 23.27, pos(al, 3, 6.3, 0.3), pos(al, 1, 6.1, 0.3), al, al, 36);
    const kp = ease(t, 21.1, 21.5), kc = ease(t, 22.3, 22.75);
    const arms = reta(SOLTO_O, TU_I, kp * (1 - ease(t, 22.9, 23.2)));   // a palma para Maria ("a mãe do meu Senhor… até mim") e desce antes do corte (regra 81)
    P_('isabel', ...I0, { e: t < 20.5 ? 'alegre' : sol(20.5, 23.2), look: -0.5, cabeca: -3, barriga: true, ...arms });
    P_('maria', ...M1, { e: 'alegre', look: 0.5, queixo: 0.1, barriga: true, ...BARRIGA_D });
    _falam.push('isabel');
  } else if (t < 27.42) {
    // ——— 10 · "e completa: 'assim que eu ouvi sua saudação, o bebê pulou de alegria…": Isabel de perto, contando; em "pulou" (26,1) a mão à barriga, o pulinho e as fagulhas ———
    _cena = '10 pulou'; _foco = ['isabel']; _alt = 0.40; _prot = 'isabel';
    amb('zacC');
    closeA(I0, 23.27, 27.42, 8, 5, 3.15, 3.0, 1.2, 34, -0.04);
    const ks = ease(t, 23.3, 23.7), kb = ease(t, 25.75, 26.1), pulo = t > 26.12 && t < 26.42 ? 0.018 * Math.sin(Math.PI * (t - 26.12) / 0.3) : 0;
    P_('isabel', ...I0, { e: sol(23.35, 27.3), look: -0.45, cabeca: -3, barriga: true, bob: pulo, ...barK(SOLTO_O, BARRIGA_D, kb) });
    fagulhas('isabel', t, 26.14);
    _falam.push('isabel');
  } else if (t < 30.74) {
    // ——— 11 · "bem-aventurada você que creu, porque vai se cumprir.": a SAUDAÇÃO; Isabel (um passo à frente) toma a mão de Maria nas suas: as mãos se ENCONTRAM no meio,
    //      à altura do peito (27,6–28,1), e ficam juntas; as duas sorriem; as cabeças separadas (regra 195) ———
    _cena = '11 saudacao'; _foco = ['isabel', 'maria']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2, 1.05, (M1[1] + I0[1]) / 2 + 0.05]; camMove(t, 27.42, 30.74, pos(al, 2, 6.2, 0.3), pos(al, 0, 6.0, 0.3), al, al, 36);
    const kd = ease(t, 27.55, 28.1);
    const kr = ease(t, 30.25, 30.65);   // as mãos se SOLTAM antes do corte (o close do 12 começa com elas soltas: regra 81)
    P_('isabel', I0[0], I0[1] + 0.25, { e: sol(27.45, 30.0), look: -0.5, cabeca: -3, lean: -3 * kd, barriga: true, ...(kr > 0 ? reta(SAUDA_I, SOLTO_O, kr) : barK(BARRIGA_D, SAUDA_I, kd)) });   // [r2] começa com a mão na barriga, como no 10 (regra 81)   // Isabel um passo À FRENTE (quem toca fica na frente)
    P_('maria', ...M1, { e: 'alegre', look: 0.5, barriga: true, ...(kr > 0 ? reta(SAUDA_M, SOLTO_O, kr) : reta(SOLTO_O, SAUDA_M, kd)) });
    _falam.push('isabel'); if (t < 30.6) _toques = [['isabel', 'maria']]; if (t < 30.25) _saudacao = { a: 'isabel', b: 'maria', sa: -1, sb: 1, desde: 28.1 };
  } else if (t < 34.42) {
    // ——— 12 · [título] "maria respira e responde: 'minha alma engrandece ao Senhor…": Maria de perto (≥ 40%); "respira" (31,1): os ombros sobem e descem; em "alma"
    //      (32,8) a mão DEITADA no peito e ela ERGUE o rosto; a luz suave do céu vem de TRÁS dos ombros (contraluz: regra 128), de fora do quadro ———
    _cena = '12 alma'; _foco = ['maria']; _alt = 0.40; _prot = 'maria'; _luzDeus = true;
    amb('zacC');
    closeA(M1, 30.74, 34.42, -12, -8, 3.0, 2.88, 1.3, 34, -0.04);
    const kv = ease(t, 30.8, 31.25), kr = t > 31.0 && t < 31.6 ? Math.sin(Math.PI * (t - 31.0) / 0.6) : 0, kp = ease(t, 32.45, 32.85), ku = ease(t, 32.75, 33.15);
    const arms = barK(SOLTO_O, BARRIGA_D, kp);   // "minha alma": as mãos pousam na barriga (o menino) e ela ERGUE o rosto
    P_('maria', ...M1, { e: t < 32.5 ? 'alegre' : sol(32.58, 34.3), look: lerp(0.4, 0, kv), ergue: 0.6 * ku, bob: 0.008 * kr, barriga: true, ...arms });
    if (t > 32.5) _falam.push('maria'); 
    contraluz('maria', ease(t, 33.0, 33.7));
  } else if (t < 36.32) {
    // ——— 13 · "ele viu a humildade da serva,": Maria em plano médio, do outro lado; a cabeça BAIXA, humilde, a mão no peito, os olhos para baixo (ternura) ———
    _cena = '13 serva'; _foco = ['maria']; _alt = 0.25;
    amb('zac');
    closeA(M1, 34.42, 36.32, -14, -11, 3.6, 3.45, 1.05, 36, 0.05);
    const kq = ease(t, 34.9, 35.5);
    P_('maria', ...M1, { e: t < 35.0 ? 'alegre' : 'ternura', look: 0.1, queixo: 0.45 * kq, barriga: true, ...BARRIGA_D });
  } else if (t < 40.47) {
    // ——— 14 · "e de agora em diante vão me chamar bem-aventurada.' aí ela vai falando que": as duas no pátio, mais aberto, os morros atrás; Maria abre as mãos em louvor
    //      (palmas para cima, à altura do peito, nunca acima do ombro), cantando; Isabel sorri ———
    _cena = '14 cantar'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2, 1.0, (M1[1] + I0[1]) / 2]; camMove(t, 36.32, 40.47, pos(al, -6, 6.0, 0.7), pos(al, -3, 6.6, 0.8), al, al, 38);
    const ka = ease(t, 36.5, 37.0);
    P_('maria', ...M1, { e: sol(36.4, 40.4), look: 0.2, ergue: 0.25 * ka, barriga: true, ...viaSolto(BARRIGA_D, ABRE_A, ka) });
    P_('isabel', ...I0, { e: 'alegre', look: -0.5, barriga: true });
    _falam.push('maria');
  } else if (t < 43.02) {
    // ——— 15 · [MAGNIFICAT · moldura dourada: o que ela canta] "Deus derruba poderosos, levanta humildes,": câmera FIXA; o PODEROSO (manto púrpura, turbante) num
    //      pedestal alto à esquerda e o HUMILDE no chão à direita; a LUZ desce de fora do quadro até o pedestal (regra 50) e em "derruba" (40,75) o pedestal DESCE ao chão
    //      (sem queda: a expressão neutra, regra 56); em "levanta" (41,95) o do humilde SOBE (regras 29/63) ———
    _cena = '15 derruba'; _foco = ['rico', 'pobre']; _alt = 0.25; parab();
    amb('parab');
    const al = [GX, 1.72, PED_Z]; camAt(pos(al, 0, 7.0, 0.1), al, 38);   // mais aberto que o 16 (nunca jump cut)
    const kd = ease(t, 40.8, 41.25), ku = ease(t, 41.98, 42.45);   // [revisão v117 · 4] cada pedestal muda ~0,3 s DEPOIS de a luz chegar nele (regra 50)
    _luzDeus = true;
    { const fR = ease(t, 41.45, 41.65), fP = ease(t, 41.45, 41.68);
      feixeEm(atras(V3(PED_X.rico, 0.55, PED_Z - 0.12), 0.45), 0.55 * (1 - fR), 1, 1.0);   // [revisão v117 r2 · 8] colunas MAIS LARGAS que os ombros (1,05 m), já inteiras: nenhuma ponta pousa numa cabeça   // a luz JÁ está atrás do pedestal do poderoso quando o plano abre (40,47: 0,33 s antes de ele descer)
      if (t > 41.45) feixeEm(atras(V3(PED_X.pobre, 0.55, PED_Z - 0.12), 0.45), 0.55 * fP * (1 - ease(t, 42.75, 43.0)), 1, 1.0); }   // (a do humilde ACENDE no lugar, sem descer sobre ele)   // e passa ao do humilde (chega em 41,68)
    const hR = pedestal('rico', PED_ALTO * (1 - kd)), hP = pedestal('pobre', PED_ALTO * ku);
    P_('rico', PED_X.rico, PED_Z, { e: t < 40.8 ? 'neutral' : 'perplexo', look: -0.2, ergue: 0.2 * (1 - kd), queixo: 0.2 * kd, moedas: 'd' }, hR);   // o poderoso com as moedas na mão
    P_('pobre', PED_X.pobre, PED_Z, { e: t < 42.0 ? 'sad' : 'alegre', look: 0.2, queixo: 0.3 * (1 - ku), ergue: 0.2 * ku, ...SOLTO_O }, hP);   // [revisão v117 r2 · 2] levantado, os braços SOLTOS até o corte (o 16 abre com ele igual: regra 81; nada de pose em "W")
    _ped = { rico: hR, pobre: hP, kd, ku };
    _obj = t < 41.0 ? ['pedestal do poderoso', [PEDESTAL.rico]] : t >= 42.2 ? ['pedestal do humilde', [PEDESTAL.pobre]] : null; _objMin = 0;   // (no meio, descendo/subindo, a ação é a pessoa)
  } else if (t < 45.62) {
    // ——— 16 · [moldura] "enche famintos e deixa rico de mãos vazias,": o humilde com o CESTO VAZIO pela alça; três pães DESCEM na luz e CAEM no cesto em "enche"
    //      (43,05–43,45), que fica cheio; o rico com as moedas na mão: em "deixa" (43,9) elas ESCORREGAM, caem no chão e rolam para fora do quadro (regra 119) e ele
    //      fica com as MÃOS VAZIAS, palmas para cima ———
    _cena = '16 enche'; _foco = ['pobre', 'rico']; _alt = 0.25; parab(); _luzDeus = true;
    amb('parab');
    const C = [GX + 8, 0], Pp = [C[0] - 0.3, C[1]], Rr = [C[0] + 0.665, C[1] - 0.05];   // o humilde à ESQUERDA, o rico à DIREITA (os lados do 15)
    const al = [C[0] + C16_AL, 1.0, C[1]]; camAt(pos(al, -16, C16_D, 0.25), al, 38);   // 16° de lado (o 15 é de frente: regra 78)
    // [revisão v117 r4 · DECISÃO] NADA cai: o CESTO no chão AO LADO do humilde, do lado de FORA (à esquerda dele, ≥ 5% da largura do contorno dele; longe do rico);
    //   a COLUNA de luz desce do alto do quadro até a BOCA do cesto (ao lado do corpo, nunca na frente nem no vão: regra 80); brilho e FAÍSCAS na boca e o cesto
    //   passa a CHEIO por um fade de 0,3 s na palavra "enche" (43,14–43,34): os pães APARECEM dentro do cesto; ele olha para o cesto e sorri, as palmas abertas
    const F0 = 43.12, F1 = 43.42, kc = ease(t, F0, F1), cheio = t >= F1;
    const kr = ease(t, 43.0, 43.35);
    P_('pobre', ...Pp, { e: 'alegre', look: -0.6 * kr, cabeca: -5 * kr, queixo: 0.2 + 0.25 * kr, ...(t < 44.3 ? reta(SOLTO_O, OI_E, kr) : reta(OI_E, SOLTO_O, ease(t, 44.3, 44.7))), ...(kr > 0.5 && t < 44.5 ? { concha: 'e' } : {}) });   // olha para o cesto (à esquerda, para baixo) e abre a palma para ele (OI_E, a direita solta); desce a mão antes de o rico abrir as dele
    const kv = ease(t, 44.45, 44.85);
    P_('rico', ...Rr, { e: 'perplexo', look: -0.2, queixo: 0.15, ...(kv > 0 ? reta(MOEDAS_R, VAZIAS, kv) : reta(SOLTO_O, MOEDAS_R, ease(t, 43.03, 43.4))), ...(t < 43.95 ? { moedas: 'd' } : {}) });
    { const Cc = V3(Pp[0], 0.3, Pp[1]).addScaledVector(camR(), -C16_DX);   // ao LADO dele, na mesma profundidade (nunca na frente do corpo)
      poeAdereco(CESTO_E, Cc, L, cheio ? '' : 'v', 0); CESTO_E.m.scale.setScalar(CESTO_CHAO); CESTO_E.m.updateMatrixWorld();
      const fd = ptAdereco(CESTO_E, 125, 172); CESTO_E.m.position.y += 0.012 - fd.y; CESTO_E.m.updateMatrixWorld(); CESTO_E.m.userData.chao = true; CESTO_H.m.userData.chao = true;   // o FUNDO pousado no chão
      CESTO_E.m.material.opacity = 1 - kc * (cheio ? 0 : 1);
      if (kc > 0 && !cheio) { poeAdereco(CESTO_H, frente(CESTO_E.m.position, 0.01), L, '', 0); CESTO_H.m.scale.setScalar(CESTO_CHAO); CESTO_H.m.renderOrder = 3; CESTO_H.m.material.opacity = kc; CESTO_H.m.updateMatrixWorld(); }   // o CHEIO por cima, no fade
      SOMBRA_CE.position.set(CESTO_E.m.position.x, 0.011, CESTO_E.m.position.z - 0.02); SOMBRA_CE.scale.set(0.8, 0.28, 1); SOMBRA_CE.visible = true;   // a sombra de contato
      const boca = ptAdereco(CESTO_E, 125, 84), U = V3(0, 1, 0).applyQuaternion(cam.quaternion), ppm = fPx() / cam.position.distanceTo(boca);
      // a COLUNA: peças alongadas do pool 'p' (a luz do Pai) empilhadas da BOCA do cesto até fora do quadro (a de baixo encosta na boca); some depois de "famintos"
      const oc = 0.6 * (1 - ease(t, 44.0, 44.4)), ms = [];
      if (oc > 0.01) { for (let i = 0; i < 6; i++) { const Q = boca.clone().addScaledVector(U, 0.5 + i * 0.85), m = glowT('p', Q.x, Q.y, Q.z, 0.42, 0.3 * oc, 1.5); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
        const M = boca.clone().addScaledVector(U, 2.7), m = glowT('p', M.x, M.y, M.z, 0.2, 0.32 * oc, 5.6); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
        for (const [h, w, a] of [[0.28, 0.3, 0.5], [0.12, 0.24, 0.45]]) { const Q = boca.clone().addScaledVector(U, h), m = glowT('p', Q.x, Q.y, Q.z, w, a * oc, 0.9); if (m) { m.userData.feixe = 'pe'; ms.push(m); } }   // o PÉ da coluna, encostado na boca
        _feixeP = { ms, P: boca.clone(), U0: U, kd: 1, ponta: boca.y }; }
      // o BRILHO na boca (quente, achatado) e as FAÍSCAS que sobem dela (brancas, pequenas), de 43,05 a 43,9
      const ob = ease(t, 43.05, 43.2) * (1 - ease(t, 43.6, 43.9)); _faiscas = [];
      if (ob > 0.01) { const hb = boca.clone().addScaledVector(U, 0.02); glowT('q', hb.x, hb.y, hb.z, 0.62, 0.55 * ob, 0.2);
        for (let i = 0; i < 7; i++) { const ph = (t * 1.6 + i / 7) % 1, x = ((i * 0.37) % 1 - 0.5) * 0.36, Q = boca.clone().addScaledVector(camR(), x).addScaledVector(U, 0.02 + 0.3 * ph), m = glowT('b', Q.x, Q.y, Q.z, 0.07, ob * Math.sin(Math.PI * ph)); if (m) { m.userData.faisca = true; _faiscas.push(m); } } }
      _enche = { boca, eixo: boca.clone(), meia: 0.07 * ppm, cheio, desde: F1, fade: [F0, F1] }; }
    // as moedas: saem da mão em 43,95, caem até o chão (44,25) e rolam para a DIREITA (o lado dele) até sair do quadro (44,9)
    { const M0 = frente(maoW('rico', 1), 0.06); MOEDAS3.forEach((m, i) => { const t0 = 43.95 + i * 0.06, q = clamp((t - t0) / 0.3), r = clamp((t - t0 - 0.3) / 0.65); if (t < t0 || r >= 1) return;
        m.visible = true; const P = M0.clone(); P.y = lerp(M0.y, 0.035, q * q); P.addScaledVector(camR(), 0.08 * i + 2.6 * r * r); m.position.copy(P); m.rotation.set(Math.PI / 2, 0, t * 9 + i); m.updateMatrixWorld(); }); }
    _vazias = { k: 'rico', desde: 44.9 };
    _obj = ['cesto', [CESTO_E.m]]; _objMin = 0.10; _donos = [['cesto', 'pobre', [CESTO_E.m]]];
  } else if (t < 48.47) {
    // ——— 17 · [moldura] "lembrando da promessa pra abraão e pra descendência.": Abraão (idoso, barba branca) no alto da colina ao entardecer, de BAIXO; ele ERGUE o rosto
    //      (as pupilas no centro: regra 71) e as estrelas vão aparecendo, uma a uma, até "descendência" (47,42) ———
    _cena = '17 abraao'; _foco = ['abraao']; _alt = 0.25; parab();
    amb('abraao');
    const AB = [ABX, -0.6], al = [AB[0], 1.55, AB[1]]; camMove(t, 45.62, 48.47, pos(al, 6, 4.6, -0.75), pos(al, 4, 4.4, -0.75), al, al, 40);
    const ku = ease(t, 45.9, 46.4);
    P_('abraao', ...AB, { e: 'alegre', look: 0, ergue: 0.7 * ku, ...reta(SOLTO_O, ABRE_A, ku), ...(ku > 0.5 ? { concha: true } : {}) }, 0.55);   // [revisão v117 · 3] a ABRE_A aprovada (palmas para cima à altura do peito)
    estrelasEm(t, 46.0, 0.22, ESTR_AB);
  } else if (t < 49.57) {
    // ——— 18 · "e enquanto isso, no céu": de volta ao rosto de Maria (fim da moldura: regra 59), no pátio ao entardecer; em "céu" (49,35) ela ERGUE o rosto para o alto ———
    _cena = '18 enquanto'; _foco = ['maria']; _alt = 0.40; _prot = 'maria';
    amb('tarde');
    closeA(M1, 48.47, 49.57, 6, 4, 3.0, 2.92, 1.3, 34, -0.12);
    const ku = ease(t, 49.0, 49.4);
    P_('maria', ...M1, { e: 'alegre', look: 0.1 * (1 - ku), ergue: 0.75 * ku, barriga: true, ...BARRIGA_D });
  } else if (t < 53.37) {
    // ——— 19 · [o SINAL] "aparece um sinal: uma mulher vestida do sol, lua debaixo dos pés,": no céu da tarde-noite, entre nuvens; a mulher (o manto dourado de sol, o véu
    //      azul) SURGE por ESCALA dentro da luz (regra 14: nada translúcido); em "sol" (51,95) a aura e os RAIOS se abrem atrás dela (regra 13); em "lua" (52,47) a LUA
    //      crescente nasce sob os pés ———
    _cena = '19 sinal'; _foco = ['mulher']; _alt = 0.25; _visao = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX, VY + 10, -90);
    const al = [VX, VY + 0.95, 0]; camMove(t, 49.57, 53.37, pos(al, 0, 6.4, -0.2), pos(al, 2, 6.1, -0.2), al, al, 40);
    const ks = ease(t, 49.6, 50.3); ESC.mulher = lerp(0.72, 1.0, ks);
    const kL = ease(t, 52.45, 52.8);
    P_('mulher', VX, 0, { e: 'serenoN', look: 0, barriga: true, semSombra: true, ...BARRIGA_D }, VY + 0.1 * kL);   // [revisão v117 · 2] no céu, SEM sombra de chão
    auraSol('mulher', lerp(0.92, 1, ks), ease(t, 51.85, 52.3));   // [revisão v117 · 14] a aura já forte no 1º quadro (o corte 18→19 sem queda de brilho)
    if (kL > 0) luaNosPes('mulher', kL);
    _sinal = { k: 'mulher', lua: kL, desde: 50.3 };
  } else if (t < 56.66) {
    // ——— 20 · "coroa de doze estrelas, em trabalho de parto,": a mulher de perto; as 12 ESTRELAS da coroa acendem uma a uma em "coroa" (53,40–53,85) num arco ACIMA da
    //      cabeça, separadas; todas à vista em "doze" (53,90: regras 134/179); "em trabalho de parto": NADA de dor nem de corpo — ela fica serena, as mãos na barriga ———
    _cena = '20 coroa'; _foco = ['mulher']; _alt = 0.40; _prot = 'mulher'; _visao = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX, VY + 6, -90);
    const al = [VX, VY + 1.42, 0]; camMove(t, 53.37, 56.66, pos(al, -6, 3.75, 0.0), pos(al, -4, 3.65, 0.0), al, al, 34);
    P_('mulher', VX, 0, { e: 'serenoN', look: 0, barriga: true, semSombra: true, ...BARRIGA_D }, VY + 0.1);
    auraSol('mulher', 1, 1);
    coroa('mulher', t, 53.40);
  } else if (t < 61.28) {
    // ——— 21 · "e um dragão vermelho enorme fica plantado esperando pra devorar o filho…": aberto; a mulher no alto à esquerda e, LONGE, embaixo à direita, o DRAGÃO
    //      (figura calma, boca fechada, sem garras nem fogo) meio escondido nas nuvens, esperando; nada de ataque; depois de "filho" (60,1) as nuvens o COBREM e ele some
    //      (não volta: regra 14) ———
    _cena = '21 dragao'; _foco = ['mulher']; _alt = 0.25; _visao = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX + 4, VY + 4, -110);
    const al = [VX + 0.85, VY - 0.4, 0]; camMove(t, 56.66, 60.77, pos(al, 0, 8.5, 0.1), pos(al, 1, 8.3, 0.1), al, al, 42);
    P_('mulher', VX, 0, { e: 'serenoN', look: 0.3, barriga: true, semSombra: true, ...barK(BARRIGA_D, COLO, ease(t, 60.85, 61.25)) }, VY + 0.1);   // [r2 · 6] uma mão na barriga; no fim as mãos vão à pose do colo do 22 (regra 81)
    auraSol('mulher', 1, 1); coroa('mulher', t, 0);
    luaNosPes('mulher');
    const ks = ease(t, 60.1, 60.72), ke = ease(t, 58.8, 59.4);
    if (ks < 1) { poeAdereco(DRAGAO, V3(VX + DRAG_P[0], VY + DRAG_P[1] - 4.5 * ks, DRAG_P[2]), '#d8c8d8', 'd'); DRAGAO.m.scale.setScalar(DRAG_S); DRAGAO.m.rotateZ(0.04 * ke); DRAGAO.m.updateMatrixWorld(); }   // coberto pelas nuvens: some e NÃO volta
    NUV_DRAGAO.position.set(0, 0.9 * ks, 0); NUV_PISO.forEach((g, i) => { g.position.y = NUV_PISO_Y[i] - 1.6; g.updateMatrixWorld(); });   // [revisão v117 · 5] o banco da frente mais BAIXO: o dragão (maior, de perfil) à vista; no fim ele AFUNDA atrás do banco
    _dragao = { obj: DRAGAO.m, some: ks, k: 'mulher' };
    _obj = DRAGAO.m.visible && ks < 0.3 ? ['dragão', [DRAGAO.m]] : null; _objMin = t < 60.0 ? 0.10 : 0;   // [revisão v117 r2 · 3] (afundando nas nuvens a ação são as nuvens que o cobrem)
  } else if (t < 63.92) {
    // ——— 22 · "só que o menino nasce e é arrebatado pra Deus e pro trono,": a mulher com o BEBÊ já nascido e enrolado nos braços (nada de parto); a LUZ desce de fora do
    //      quadro até o bebê (61,4–61,95) e em "arrebatado" (61,95) ele SOBE dentro dela, para fora do quadro, para o alto ("pra Deus": Deus só como luz); ela ergue o rosto
    //      e abre as mãos, palmas para cima ———
    _cena = '22 arrebatado'; _foco = ['mulher']; _alt = 0.25; _visao = true; _luzDeus = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX, VY + 8, -90);
    const al = [VX, VY + 1.15, 0]; camMove(t, 61.28, 61.95, pos(al, 5, 3.9, 0.05), pos(al, 3, 5.5, 0.05), al, al, 38);   // abre devagar enquanto ela segura o menino (o céu para ele subir)
    const T0 = 61.95, ks = clamp((t - T0) / 1.35), ka = ease(t, 61.95, 62.3), ku = ease(t, 62.1, 62.6), noColo = t < T0;
    P_('mulher', VX, 0, { e: t < 63.4 ? 'alegre' : 'neutral', look: 0, ergue: 0.6 * ku, semSombra: true, ...(noColo ? { ...COLO, bebe: 'colo', bebeAcordado: t > 61.3 } : t < 63.3 ? reta(COLO, ABRE_A, ka) : reta(ABRE_A, SOLTO_O, ease(t, 63.3, 63.8))), ...(!noColo && ka > 0.5 && t < 63.55 ? { concha: true } : {}) }, VY + 0.1);   // as mãos descem antes do corte (regra 81)
    auraSol('mulher', 1, 0.9); coroa('mulher', t, 0); luaNosPes('mulher');
    { const B0 = frente(poseCartao('mulher', ...BEBE_UV), 0.015), U = V3(0, 1, 0).applyQuaternion(cam.quaternion), B = frente(B0, 0.07 * clamp(ks * 8)).clone().addScaledVector(U, 2.6 * ks * ks).addScaledVector(camR(), 0.74 * sm(clamp(ks * 4)));   // sobe em ARCO para a direita: nunca passa na frente do rosto dela
      if (t > 61.6) feixeEm(B0.clone().addScaledVector(camR(), 0.6 + 0.14 * sm(clamp(ks * 4))).addScaledVector(U, Math.max(0.2, 2.6 * ks * ks - 0.12)), 0.8 * (1 - ease(t, 63.2, 63.6)), ease(t, 61.6, 61.95), 0.45);   // [revisão v117 · 12] a luz chega AO LADO dela e depois ACOMPANHA o menino (termina nele, nunca no ar)   // a luz desce AO LADO dela (nunca sobre o rosto), onde o menino vai subir
      if (!noColo) { poeAdereco(BEBE_A, B, L, 'b'); BEBE_A.m.scale.setScalar(cards.mulher.m.scale.x); BEBE_A.m.updateMatrixWorld(); }   // o MESMO tamanho do bebê desenhado no colo
      _bebeSobe = { obj: BEBE_A.m, desde: T0, B0, noColo }; }
    if (t < 61.45) { _obj = ['bebê', () => { const a = poseCartao('mulher', 300, 515), b = poseCartao('mulher', 300, 675); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }]; _objMin = 0.10; }   // ("nasce", 61,3) depois de 61,95 o bebê SAI do quadro subindo (a ação): quem o confere é a S6
  } else if (t < 65.67) {
    // ——— 23 · "e a mulher foge pro deserto,": o deserto ao amanhecer, câmera FIXA; a mulher (o manto de sol e a coroa de estrelas) atravessa depressa da DIREITA para a
    //      ESQUERDA (longe do lado do dragão), ≥ 1/3 da largura (regras 10/38) ———
    _cena = '23 foge'; _foco = ['mulher']; _alt = 0.25;
    amb('deserto');
    const al = [FG[0], 0.95, FG[1]]; camAt(pos(al, 0, 6.0, 0.35), al, 38);
    const q = clamp((t - 63.92) / 1.75), x = FG[0] + 0.6 - 1.2 * q;
    P_('mulher', x, FG[1], { e: 'abatido', look: -0.45, ...passo(t, 10.5) });   // [revisão v117 · 13 / r2 · 4] a fuga: PREOCUPADA (sobrancelhas de preocupação, boca para baixo), nunca o V com meio sorriso que lia como deboche (regra 39)
    coroa('mulher', t, 0);
    _partida = { mulher: proj(x, 1.0, FG[1])[0] };
  } else if (t < 68.32) {
    // ——— 24 · "num lugar preparado pra ela ser sustentada por um tempo.": o oásis: a tenda, a palmeira, a fonte e, na esteira, o PÃO e o jarro de água (o lugar já pronto);
    //      ela chega pela direita e para ao lado da esteira; em "preparado" (66,05) a LUZ desce de fora do quadro SOBRE ela (a poça nos pés dela: regra 61); "sustentada":
    //      a mão no peito, sorrindo ———
    _cena = '24 preparado'; _foco = ['mulher']; _alt = 0.25; _luzDeus = true;
    amb('deserto');
    const S = [OASIS.x - 0.95, OASIS.z + 0.55], al = [S[0] + 0.45, 0.95, S[1]]; camAt(pos(al, 8, 5.6, 0.45), al, 38);
    const q = clamp((t - 65.67) / 0.6), x = S[0] + 0.5 * (1 - q), kp = ease(t, 66.75, 67.15);
    P_('mulher', x, S[1], { e: t < 66.1 ? 'abatido' : 'alegre', look: 0.2, ...(q < 1 ? passo(t, 9) : {}), ...reta(SOLTO_O, ABRE_A, kp), ...(kp > 0.5 ? { concha: true } : {}) });   // "sustentada": as mãos abertas, palmas para cima (recebe)
    coroa('mulher', t, 0);
    { const kd = ease(t, 65.85, 66.4), kq = ease(t, 66.35, 66.75); if (t > 65.85) feixeDesce('mulher', FEIXE_O, kd);
      POCA_H.position.set(S[0], 0.045, S[1] + 0.1); POCA_H.visible = kq > 0.01; POCA_H.material.opacity = 0.75 * kq;
      const u = _feixe ? clamp((topoCartao('mulher').y - _feixe.ponta) / 1.2, 0, 1) : 0, kh = u * u * (3 - 2 * u); luzAtras('mulher', 0.5 * kh); }
  } else if (t < 69.52) {
    // ——— 25 · "maria fica com isabel": de volta à casa de Zacarias, à tarde: as duas lado a lado, conversando e sorrindo ———
    _cena = '25 fica'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('tardeZ');
    const al = [(M1[0] + I0[0]) / 2, 1.05, (M1[1] + I0[1]) / 2]; camMove(t, 68.32, 69.52, pos(al, -6, 6.3, 0.3), pos(al, -8, 6.15, 0.3), al, al, 36);
    P_('maria', ...M1, { e: sol(68.4, 69.4), look: 0.5, barriga: true, ...BARRIGA_D });
    P_('isabel', ...I0, { e: 'alegre', look: -0.5, barriga: true, ...BARRIGA_D });
    _falam.push('maria');
  } else if (t < 72.07) {
    // ——— 26 · "uns três meses, e depois volta pra casa,": o corte NA palavra (regra 131): a casa ao entardecer, câmera FIXA, e TRÊS LUAS no céu, separadas (os três meses:
    //      regras 134/179, à vista desde o 1º quadro); em "volta" (70,6) Maria parte para a ESQUERDA (a volta: o caminho de ida ao contrário), ≥ 1/3 da largura;
    //      Isabel se despede com a palma para cima ———
    _cena = '26 volta'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('tardeZ');
    const al = [M1[0] + 0.65, 1.45, M1[1]]; camAt(pos(al, -2, 7.6, 0.25), al, 36);   // [revisão v117 · 10] mais céu acima do muro para as luas   // a porta da casa FORA do quadro inteira (regra 68)
    const q = clamp((t - 70.45) / 1.55), x = M1[0] - 1.65 * q, kp = ease(t, 70.3, 70.7);
    P_('maria', x, M1[1], { e: 'alegre', look: -0.45, barriga: true, ...barK(BARRIGA_D, SOLTO_O, ease(t, 69.95, 70.4)), ...(q > 0 && q < 1 ? passo(t, 8.5) : {}) });
    P_('isabel', ...I0, { e: 'alegre', look: -0.5, barriga: true, ...barK(BARRIGA_D, TU_I, kp) });
    luas3();
    _partida = { maria: proj(x, 1.0, M1[1])[0] }; _sai = { ks: ['maria'], desde: 70.45 }; if (!dentroX('maria', x, M1[1])) _foco = ['isabel'];   // saindo pela borda (a partida é medida no _partida)
    _obj = ['três luas', LUAS3.map(A => A.m)]; _objMin = 0;
  } else {
    // ——— 27 · "e fica aquele silêncio de quem sabe que tem algo gigante acontecendo por trás de tudo.": Maria de perto no caminho do monte, na luz dourada da tarde,
    //      a mão na barriga; em "sabe" (73,0) ergue o rosto para o céu, serena, e a luz suave vem de TRÁS dos ombros (Deus só como luz) ———
    _cena = '27 silencio'; _foco = ['maria']; _alt = 0.40; _prot = 'maria'; _luzDeus = true;
    amb('ouro');
    closeA(MP_FIM, 72.07, DUR, -9, -4, 3.05, 2.9, 1.3, 34, -0.06);
    const ku = ease(t, 72.95, 73.45);
    P_('maria', ...MP_FIM, { e: 'alegre', look: lerp(-0.3, 0, ku), ergue: 0.55 * ku, barriga: true, ...barK(SOLTO_O, BARRIGA_D, ease(t, 72.3, 72.75)) });   // [r2] chega com os braços soltos (o fim do 26) e pousa a mão na barriga
    contraluz('maria', ease(t, 73.3, 74.2) * 0.9);
  }
