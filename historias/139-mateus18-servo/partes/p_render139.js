  // ——— [139] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria: olhos do serenoN, boca falaN (129/133/137)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');         // a fala triste-preocupada (132/137): aflição, súplica (nada de raiva)
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a pergunta (133 rev 1): as sobrancelhas erguidas, a boca falaN
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta)
  const oraK = k => ({ ...gesto(ORA_B, k), ...(k > 0.15 ? { ora: true } : {}) });   // as mãos POSTAS (ORA_B de 108, pelo caminho aprovado do gesto)
  const falaE = k => { const A = vai(FALA_PE, k); return { armL: A.armL, bendL: A.bendL, ...(k > 0.85 ? { concha: 'e' } : {}) }; };   // a palma ESQUERDA para cima (abre já no alto)
  const falaD = k => { const A = vai(FALA_P, k); return { armR: A.armR, bendR: A.bendR, ...(k > 0.85 ? { concha: 'd' } : {}) }; };   // a palma DIREITA para cima
  // [rev 2 · regra 3] o "NÃO" de Jesus é a CABEÇA que balança (a nega das outras histórias, ampla) com o rosto sério de quem fala (falaN), as mãos QUIETAS embaixo.
  //   A palma de pé à frente do peito não cabe no cartão de Jesus sem quebrar uma regra existente: na caixa do peito (u 235–365, v 440–540) é a M1; fora dela, acima do
  //   cinto, o cotovelo sai (regra 197) ou o topo da palma encosta na barba comprida (W13); abaixo de v 540 é a palma no cinto (N2). Nenhuma isenção: a recusa se lê na
  //   cabeça, medida pela NG (p_audit139), e a OI reprova qualquer palma de pé ao lado do ombro ("oi")
  const salao = () => { amb('salao'); parab(); PERG_REI(); };      // o PALÁCIO (o rolo sempre na mesa do rei: regra 181) dentro da MOLDURA dourada (regra 59)
  const ruaP = () => { amb('campoL'); parab(); };                   // a RUA da parábola: o tom dourado da lembrança (campoL de 104) dentro da moldura
  const estr = () => { amb('tarde'); semNevoa(); };                // a ESTRADA de Pedro e Jesus no fim de tarde
  const alPJ = [(PD[0] + JS[0]) / 2, 1.0, (PD[1] + JS[1]) / 2];
  const negaC = (t, a, b, amp = 13) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;   // a negação de cabeça (a nega das outras histórias: 15 rad/s, a amplitude sobe e desce)
  const ORA_9 = { ...ikRamo(-1, 291, 505, -1), ...ikRamo(1, 309, 505, 1), ora: true };   // as mãos postas no PEITO (a ORA da base, v 505: o ajoelhado com as mãos na barriga lia sentado)
  const ora9K = k => ({ ...gesto(ORA_9, k), ...(k > 0.15 ? { ora: true } : {}) });
  const AL2 = [REI[0] - 0.31, 1.0, REI[1] + 0.15], AL9 = [REI[0] - 0.6, 0.95, SV[1] - 0.1], AL11 = [SV[0] - 0.12, 0.75, SV[1]];
  const CAM10 = [-6, 4.0, 2.45, -4, 3.9, 2.4];   // (10: de cima: o piso atrás casa o brilho com o 09 e o 11 sem baixar a luz)
  const CAM20 = [-37, 4.85, 3.62, -37, 4.8, 3.58];
  const CAM9 = [-44, 4.3, 3.25, -44, 4.2, 3.17], CAM11 = [14, 2.9, 2.3, 13, 2.85, 2.26];   // (09: 3/4 de cima, ≥ 38°; 11: de cima pela direita, o servo levantando)   // os planos a dois do palácio (servo, rei, mesa) e os de cima (o servo de joelhos)
  // o REI com a mão DIREITA pousada no rolo do lado dele (a mesa fica à direita dele)
  const roloMao = () => ROLO_D.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.035, 0));
  const maoNoF = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikFora(sd, u, v); };   // a mão num ponto do mundo com o cotovelo para FORA (o alvo está para fora do ombro: nada de braço em "<")
  const maoRolo = () => ({ ...SOLTO_O, ...maoNoB('rei', 1, roloMao()) });   // (o rolo 0,4–0,6 m para fora do ombro: o braço quase estendido, o cotovelo baixo, nada de "<")
  // o caminho da mão até o rolo: os ângulos em reta do braço solto até o alvo (o cotovelo fica para fora o caminho todo)
  const vaiRolo = k => reta(SOLTO_O, maoRolo(), k);

  if (t < 2.55) {
    // ——— 01 · "pedro tá ali com jesus, vida seguindo,": a ESTRADA no fim da tarde; PEDRO (à esquerda) e JESUS (à direita), lado a lado, de pé; a câmera BAIXA (o horizonte,
    //      a aldeia e as árvores ficam abaixo das cabeças: regra 109) chega devagar; Jesus olha o caminho, Pedro olha para o chão ———
    _cena = '01 estrada'; _foco = ['pedro', 'jesus']; _alt = 0.30; _fora = true;
    estr();
    camMove(t, 0, 2.55, pos(alPJ, 4, 6.6, -0.05), pos(alPJ, 2, 6.2, -0.05), alPJ, alPJ, 36);
    P_('pedro', ...PD, { e: 'sad', look: -0.25, queixo: 0.15, ...SOLTO_O });
    P_('jesus', ...JS, { e: 'serenoN', look: -0.2, ...SOLTO_O });
    _grupo = { nome: 'os dois', ks: ['pedro', 'jesus'], n: 2, cabecas: true };
  } else if (t < 5.45) {
    // ——— 02 · "só que ele tá engasgado com gente pisando na bola com ele.": PEDRO de perto, incomodado (as sobrancelhas tristes, a boca fechada), o rosto virado para o lado
    //      e baixo, os braços soltos (QUIETO: ele ainda não fala) ———
    _cena = '02 engasgado'; _foco = ['pedro']; _alt = 0.40; _fora = true;
    estr();
    { const al = [PD[0], 1.15, PD[1]]; camMove(t, 2.55, 5.45, pos(al, -8, 3.8, -0.15), pos(al, -6, 3.6, -0.15), al, al, 36); }
    const kv = ease(t, 2.75, 3.25);
    P_('pedro', ...PD, { e: 'sad', look: lerp(-0.25, -0.45, kv), cabeca: -4 * kv, queixo: lerp(0.15, 0.3, kv), ...SOLTO_O });
    if (t > 3.25) _quieto = { k: 'pedro', longe: -1 };
  } else if (t < 9.65) {
    // ——— 03 · "ele chega e manda: 'senhor, quantas vezes eu perdoo? até sete?'": os dois, pela esquerda; Pedro vira o rosto para Jesus ("chega", 5,68) e pergunta com a
    //      PALMA DIREITA para cima, à altura do peito, acenando um pouco a cada conta (nunca o dedo em riste); Jesus o escuta ———
    _cena = '03 pergunta'; _foco = ['pedro', 'jesus']; _alt = 0.30; _fora = true;
    estr();
    camMove(t, 5.45, 9.65, pos(alPJ, -10, 6.3, -0.05), pos(alPJ, -8, 6.05, -0.05), alPJ, alPJ, 36);
    const kv = ease(t, 5.6, 6.05), kp = ease(t, ...CONTA_T), bat = pulsoAc(t, CONTA139_TS, 14, 0.3);
    const CONTA = { ...SOLTO_O, ...ikBaixo(1, 480, 560 - bat), concha: 'd' };
    P_('pedro', ...PD, { e: t < 6.76 ? 'sad' : fP(6.76, 9.43), look: lerp(-0.45, 0.5, kv), cabeca: lerp(-4, 3, kv), queixo: lerp(0.3, 0.05, kv), ...SOLTO_O, ...(kp > 0 ? (() => { const A = vai(CONTA, kp); return { armR: A.armR, bendR: A.bendR, ...(kp > 0.85 ? { concha: 'd' } : {}) }; })() : {}) });
    P_('jesus', ...JS, { e: 'serenoN', look: lerp(-0.2, -0.5, kv), ...SOLTO_O });
    _grupo = { nome: 'os dois', ks: ['pedro', 'jesus'], n: 2, cabecas: true };
  } else if (t < 13.6) {
    // ——— 04 · "e jesus: 'não, pera… é setenta vezes sete.'": JESUS de perto, sereno, de OLHOS ABERTOS (nada de sorriso): a palma do "não" à frente do peito em "não"
    //      (10,73), que desce, e a palma ESQUERDA aberta para cima, para Pedro, em "setenta vezes sete" ———
    _cena = '04 setenta'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr();
    { const al = [JS[0], 1.15, JS[1]]; camMove(t, 9.65, 13.6, pos(al, 10, 3.8, -0.15), pos(al, 8, 3.6, -0.15), al, al, 36); }
    const ks = ease(t, ...SETE_T);
    _nao139 = { k: 'jesus', a: NAO_T[0], b: NAO_T[1] };
    P_('jesus', ...JS, { e: t < 9.9 ? 'serenoN' : fN(9.9, 13.3), look: -0.35, nega: negaC(t, ...NAO_T), ...SOLTO_O, ...falaE(ks), aceno: pulsoAc(t, [12.47, 12.92], 4, 0.35) });
  } else if (t < 15.65) {
    // ——— 05 · "aí jesus já puxa a comparação:": os dois pela direita; JESUS fala para Pedro com a palma ESQUERDA aberta para cima (a do 04), Pedro escuta, sério ———
    _cena = '05 comparacao'; _foco = ['pedro', 'jesus']; _alt = 0.30; _fora = true;
    estr();
    camMove(t, 13.6, 15.65, pos(alPJ, 12, 6.3, -0.05), pos(alPJ, 10, 6.1, -0.05), alPJ, alPJ, 36);
    P_('pedro', ...PD, { e: 'serenoN', look: 0.5, cabeca: 3, ...SOLTO_O });
    P_('jesus', ...JS, { e: t < 13.88 ? 'serenoN' : fN(13.88, 15.51), look: -0.5, ...SOLTO_O, ...falaE(1) });
    _grupo = { nome: 'os dois', ks: ['pedro', 'jesus'], n: 2, cabecas: true };
  } else if (t < 17.2) {
    // ——— 06 · "tem um rei acertando contas": a PARÁBOLA na moldura dourada: o SALÃO do palácio (as cortinas roxas); o REI de coroa,
    //      de pé, e a mesa com o ROLO aberto em branco à direita dele; a mão direita pousa no rolo ("acertando contas"), ele olha o rolo ———
    _cena = '06 rei'; _foco = ['rei']; _alt = 0.30; _fora = false;
    salao();
    { const al = [REI[0] + 0.38, 1.0, REI[1]]; camMove(t, 15.65, 17.2, pos(al, 4, 6.6, 0.35), pos(al, 2, 6.3, 0.35), al, al, 38); }
    poe('rei', ...REI);
    const kr = ease(t, ...ROLO_T);
    P_('rei', ...REI, { e: 'serenoN', look: 0.35 * kr, queixo: 0.2 * kr, ...SOLTO_O, ...(kr > 0 ? vaiRolo(kr) : {}) });
  } else if (t < 20.4) {
    // ——— 07 · "e aparece um servo devendo uma fortuna, sem condição nenhuma,": o SERVO de perto, diante do rei (fora do quadro, à direita: o servo olha para ele), aflito
    //      (sobrancelhas tristes, nada de raiva), as mãos soltas, baixando o rosto em "sem condição" ———
    _cena = '07 servo'; _foco = ['servo']; _alt = 0.40; _fora = false;
    salao();
    { const al = [SV[0] - 0.1, 1.1, SV[1]]; camMove(t, 17.2, 20.4, pos(al, -4, 3.55, 0.1), pos(al, -2, 3.4, 0.1), al, al, 38); }
    poe('rei', ...REI);
    const kb = ease(t, 19.3, 19.8);
    P_('rei', ...REI, { e: 'serenoN', look: -0.45, ...maoRolo() });
    P_('servo', ...SV, { e: 'sad', look: 0.45, cabeca: 3, queixo: 0.25 * kb, ...SOLTO_O });
  } else if (t < 24.15) {
    // ——— 08 · "e o rei já ordena vender tudo — ele, família, tudo — pra pagar.": pela direita; o rei SÉRIO tira a mão do rolo e estende a palma ESQUERDA para o servo
    //      (regra 58: palma para cima, a mão na direção dele, nunca o dedo); o servo, aflito, baixa o rosto — nada de correntes, guardas ou família ———
    _cena = '08 ordena'; _foco = ['servo', 'rei']; _alt = 0.25; _fora = false;
    salao();
    camMove(t, 20.4, 24.15, pos(AL2, 8, 8.8, 0.3), pos(AL2, 10, 8.6, 0.3), AL2, AL2, 38);
    poe('rei', ...REI);
    const kd = ease(t, 20.45, 20.85), kv = ease(t, ...VENDE_T) * (1 - ease(t, 23.55, 24.05)), kc = ease(t, 22.2, 22.7);
    const AD = reta(maoRolo(), SOLTO_O, kd), AE = vai(VOCE_E, kv);
    P_('rei', ...REI, { e: t < 20.93 ? 'serenoN' : fN(20.93, 24.02), look: -0.5, ...SOLTO_O, armR: AD.armR, bendR: AD.bendR, armL: AE.armL, bendL: AE.bendL, ...(kv > 0.85 ? { concha: 'e' } : {}) });
    P_('servo', ...SV, { e: 'sad', look: 0.45, cabeca: 3, queixo: lerp(0.25, 0.4, kc), ...SOLTO_O });
    _grupo = { nome: 'rei e servo', ks: ['servo', 'rei'], n: 2, cabecas: true };
  } else if (t < 28.2) {
    // ——— 09 · "o servo se joga no chão e solta: 'tem paciência comigo que eu pago tudo'": de CIMA e em 3/4, pela esquerda (regras 1/53/57: ≥ 35°, as solas à vista), com o
    //      REI de pé no quadro diante dele e a cortina roxa ao fundo; o servo AJOELHA em "joga" (0,5 s) e junta as MÃOS POSTAS no PEITO, o rosto erguido para o rei, a fala de
    //      súplica (triste); o rei olha para baixo, para ele. [rev] sem baixar a luz do salão: o brilho se acerta no enquadramento (mais cortina, menos piso) ———
    _cena = '09 ajoelha'; _foco = ['servo', 'rei']; _alt = 0.25; _fora = false;
    salao();
    camMove(t, 24.15, 28.2, pos(AL9, CAM9[0], CAM9[1], CAM9[2]), pos(AL9, CAM9[3], CAM9[4], CAM9[5]), AL9, AL9, 40);
    poe('rei', ...REI);
    const kj = ease(t, ...JOGA_T), ko = ease(t, ...POSTA_T);
    P_('rei', ...REI, { e: 'serenoN', look: -0.45, queixo: 0.15, ...SOLTO_O });
    P_('servo', ...SV, { e: t < 26.33 ? 'sad' : fT(26.33, 27.99), look: 0.45, cabeca: 3, ergue: 0.1 * ko, queixo: 0.25 * (1 - ko), ajoelhado: kj, solas: kj > 0.4, ...ora9K(ko) });
    _ajoelha = { k: 'servo' };
    _grupo = { nome: 'servo e rei', ks: ['servo', 'rei'], n: 2, cabecas: true };
  } else if (t < 30.35) {
    // ——— 10 · "e o rei, do nada, fica com compaixão,": o REI de perto (a mesa com o rolo inteira ao lado dele); o rosto se ABRANDA (as sobrancelhas tristes da ternura,
    //      olhando para baixo, para o servo) em "compaixão" (29,84) — os olhos abertos, nada de sorriso presunçoso ———
    _cena = '10 compaixao'; _foco = ['rei']; _alt = 0.40; _fora = false;
    salao();
    { const al = [REI[0] + 0.25, 1.15, REI[1]]; camMove(t, 28.2, 30.35, pos(al, CAM10[0], CAM10[1], CAM10[2]), pos(al, CAM10[3], CAM10[4], CAM10[5]), al, al, 38); }
    poe('rei', ...REI);
    const kt = ease(t, TERNO_T, TERNO_T + 0.4);
    P_('rei', ...REI, { e: t < TERNO_T ? 'serenoN' : 'sad', look: -0.5, queixo: lerp(0.15, 0.3, kt), cabeca: -3 * kt, ...SOLTO_O });
  } else if (t < 31.35) {
    // ——— 11 · "solta o cara": de cima, pela esquerda (≥ 35°: ele ainda está de joelhos no 1º quadro); o SERVO se LEVANTA aliviado em "solta" (30,48) ———
    _cena = '11 levanta'; _foco = ['servo']; _alt = 0.30; _fora = false;
    salao();
    camMove(t, 30.35, 31.35, pos(AL11, CAM11[0], CAM11[1], CAM11[2]), pos(AL11, CAM11[3], CAM11[4], CAM11[5]), AL11, AL11, 40);
    poe('rei', ...REI);
    const kl = ease(t, ...LEVANTA_T), ko = 1 - ease(t, 30.36, 31.0);
    P_('rei', ...REI, { e: 'sad', look: -0.5, queixo: 0.3, cabeca: -3, ...SOLTO_O });
    // [rev] o alívio de OLHOS ABERTOS (o serenoSorri de olhos fechados lia presunçoso): o rosto erguido, o serenoN calmo
    P_('servo', ...SV, { e: t < 30.9 ? 'sad' : 'serenoN', look: 0.45, cabeca: 3, ergue: 0.12 * ease(t, 30.9, 31.3), ajoelhado: 1 - kl, solas: kl < 0.6, ...ora9K(ko) });
    _levanta139 = { k: 'servo', a: LEVANTA_T[0], b: LEVANTA_T[1] };
    if (kl < 0.999) _ajoelha = { k: 'servo' };
  } else if (t < 33.25) {
    // ——— 12 · "e perdoa a dívida inteira.": o REI e a mesa de CIMA (o rolo inteiro, ≥ 10% da altura: regras 8/27); a mão DIREITA vai ao ROLO e o ENROLA em "perdoa a
    //      dívida" (a dívida perdoada) — a mão no rolo o tempo todo em que ele anda (regra 16); o rosto terno ———
    _cena = '12 perdoa'; _foco = ['rei']; _alt = 0.40; _fora = false;
    salao();
    { const al = [REI[0] + 0.3, 0.9, REI[1]]; camMove(t, 31.35, 33.25, cAng(al, -10, 5.0, 40), cAng(al, -8, 4.9, 40), al, al, 38); }
    poe('rei', ...REI);
    const ki = ease(t, FECHA_T[0], FECHA_T[1]), kf = ease(t, FECHA_T[2], FECHA_T[3]);
    pergaminho(1 - 0.4 * kf);
    P_('rei', ...REI, { e: 'sad', look: 0.35, queixo: 0.3, ...SOLTO_O, ...(ki > 0 ? vaiRolo(ki) : {}) });
    _obj = ['o rolo', [PERG]]; _objMin = 0.10; _inteiros.push(['o rolo', [PERG]]);
    _rolo139 = { ativo: t >= FECHA_T[2] && t < FECHA_T[3], P: roloMao(), sd: 1 };
  } else if (t < 36.75) {
    // ——— 13 · "só que ele sai dali e encontra um colega que deve bem menos,": a RUA (no dourado da parábola), câmera FIXA; o SERVO entra pela esquerda andando de perfil
    //      e PARA diante do COLEGA, parado à direita ———
    _cena = '13 encontra'; _foco = ['servo', 'colega']; _alt = 0.25; _fora = true;
    ruaP();
    { const al = [(SR0[0] + CL[0]) / 2, 1.0, 0.55]; camAt(pos(al, 0, 7.6, 0.05), al, 38); }
    const ka = clamp((t - ANDA_T[0]) / (ANDA_T[1] - ANDA_T[0])), x = lerp(SR0[0], SR[0], ka), anda = t > ANDA_T[0] && t < ANDA_T[1];
    P_('servo', x, lerp(SR0[1], SR[1], ka), { e: 'serenoN', look: 0.45, cabeca: 3, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    P_('colega', ...CL, { e: 'serenoN', look: -0.4, cabeca: -2, ...SOLTO_O });
    _grupo = { nome: 'colegas', ks: ['servo', 'colega'], n: 2, cabecas: true };
  } else if (t < 39.95) {
    // ——— 14 · "agarra o cara e aperta, tipo: 'paga o que me deve'": mais perto, pela esquerda; o servo SEGURA a MANGA do colega (a mão no antebraço dele, longe do pescoço
    //      e da cabeça) e, de rosto fechado (sem raiva), solta a manga e estende a PALMA para cima, cobrando; o colega, aflito (as sobrancelhas tristes; o "O" de choque saiu), ergue as mãos à frente do peito ———
    _cena = '14 cobra'; _foco = ['servo', 'colega']; _alt = 0.30; _fora = true;
    ruaP();
    { const al = [(SR[0] + CL[0]) / 2, 1.1, 0.55]; camMove(t, 36.75, 39.95, pos(al, -10, 4.9, 0.0), pos(al, -8, 4.75, 0.0), al, al, 38); }
    const km = ease(t, 36.85, 37.6);
    P_('colega', ...CL, { e: t < 37.0 ? 'serenoN' : 'sad', look: -0.45, cabeca: -2, ...SOLTO_O, ...oraK(0.55 * km) });
    poe('servo', ...SR);
    const M = mangaDe('colega'), kg = ease(t, ...AGARRA_T), kc = ease(t, ...COBRA_T);
    const NA = { ...SOLTO_O, ...maoNoF('servo', 1, M) };
    const AR = kc > 0 ? reta(NA, COBRA_D, kc) : arcoA(SOLTO_O, NA, kg);
    P_('servo', ...SR, { e: t < 39.01 ? 'serenoN' : fN(39.01, 39.77), look: 0.45, cabeca: 3, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(kc > 0.85 ? { concha: 'd' } : {}) });
    if (kg > 0 && kc < 1) _toques.push(['servo', 'colega']);
    if (kg >= 0.999 && kc <= 0.001) _agarra = { de: 'servo', sd: 1, em: 'colega' };
    if (kc > 0.85) _cobra = { k: 'servo', alvo: 'colega', sd: 1 };
    _grupo = { nome: 'colegas', ks: ['servo', 'colega'], n: 2, cabecas: true };
  } else if (t < 42.4) {
    // ——— 15 · "e o outro repete: 'tem paciência comigo'": o COLEGA de perto, de MÃOS POSTAS, assustado e suplicante (a fala triste) ———
    _cena = '15 paciencia'; _foco = ['colega']; _alt = 0.40; _fora = true;
    ruaP();
    { const al = [CL[0], 1.15, CL[1]]; camMove(t, 39.95, 42.4, pos(al, 12, 3.8, -0.05), pos(al, 10, 3.65, -0.05), al, al, 36); }
    const ko = ease(t, ...POSTA2_T);
    P_('colega', ...CL, { e: t < 41.11 ? 'sad' : fT(41.11, 42.1), look: -0.45, cabeca: -2, ...SOLTO_O, ...oraK(0.55 + 0.45 * ko) });
  } else if (t < 44.45) {
    // ——— 16 · "mas ele não quer nem saber e manda prender.": o SERVO de perto; VIRA o rosto para longe do colega (não quer saber) e, em "manda prender" (43,61), a palma
    //      DIREITA aponta para LONGE, para a direita (o antebraço na diagonal, longe da cabeça: regras 173/183) ———
    _cena = '16 prender'; _foco = ['servo']; _alt = 0.40; _fora = true;
    ruaP();
    { const al = [SR[0] + 0.15, 1.15, SR[1]]; camMove(t, 42.4, 44.45, pos(al, -12, 3.9, -0.05), pos(al, -10, 3.75, -0.05), al, al, 36); }
    const kv = ease(t, ...VIRA_T), kp = ease(t, ...PRENDE_T);
    const A = vai(LONGE_D, kp);
    P_('servo', ...SR, { e: t < 43.61 ? 'serenoN' : fN(43.61, 44.29), look: lerp(0.45, -0.4, kv) * (1 - kp) + 0.5 * kp, cabeca: lerp(3, -4, kv) * (1 - kp) + 3 * kp, ...SOLTO_O, armR: A.armR, bendR: A.bendR, ...(kp > 0.85 ? { concha: 'd' } : {}) });
    if (kp > 0.85) _apontaLonge = { k: 'servo', sd: 1, dir: 1 };
  } else if (t < 45.45) {
    // ——— 17 · "os outros servos veem,": na rua, os DOIS SERVOS olham para a direita (para onde o colega é levado), tristes ———
    _cena = '17 veem'; _foco = ['s1', 's2']; _alt = 0.30; _fora = true;
    ruaP();
    { const al = [(VE.s1[0] + VE.s2[0]) / 2, 1.05, (VE.s1[1] + VE.s2[1]) / 2]; camMove(t, 44.45, 45.45, pos(al, 8, 5.6, 0.0), pos(al, 6, 5.45, 0.0), al, al, 38); }
    const km = ease(t, 44.9, 45.35);
    P_('s1', ...VE.s1, { e: 'sad', look: 0.5, cabeca: 3, queixo: 0.2 * km, ...SOLTO_O });
    P_('s2', ...VE.s2, { e: 'sad', look: 0.5, cabeca: 3, queixo: 0.2 * km, ...SOLTO_O });
    _grupo = { nome: 'servos', ks: ['s1', 's2'], n: 2, cabecas: true };
  } else if (t < 46.45) {
    // ——— 18 · "ficam mal": a ESCOLTA, câmera FIXA: o COLEGA anda triste para a direita, de perfil, com o GUARDA andando AO LADO, à frente dele (sem tocá-lo: regra 170;
    //      sem cela, grades ou correntes); os dois andam ≥ 1/3 da largura ———
    _cena = '18 escolta'; _foco = ['colega', 'guarda']; _alt = 0.30; _fora = true;
    ruaP();
    { const al = [ESC0.colega[0] + 0.5 + ESC_D / 2, 1.0, 0.45]; camAt(pos(al, 0, 7.9, 0.05), al, 38); }
    const ka = clamp((t - ESCOLTA_T[0]) / (ESCOLTA_T[1] - ESCOLTA_T[0])), dx = ESC_D * ka, anda = ka < 1;
    P_('colega', ESC0.colega[0] + dx, ESC0.colega[1], { e: 'sad', look: 0.4, queixo: 0.3, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    P_('guarda', ESC0.guarda[0] + dx, ESC0.guarda[1], { e: 'serenoN', look: 0.4, ...SOLTO_O, ...(anda ? passo(t + 0.08, 6.5) : {}) });
    _escolta = { ks: ['colega', 'guarda'], dx, d: ESC_D };
    _grupo = { nome: 'escolta', ks: ['colega', 'guarda'], n: 2, cabecas: true };
  } else if (t < 48.55) {
    // ——— 19 · "e correm contar pro rei, e o rei chama": o PALÁCIO; os DOIS SERVOS diante do rei, contando, tristes (a palma para cima do s1); o rei escuta, sério, e em
    //      "chama" (48,25) estende a palma esquerda para a esquerda (para quem vem) ———
    _cena = '19 contam'; _foco = ['s2', 's1', 'rei']; _alt = 0.25; _fora = false;
    salao();
    { const al = [REI[0] - 0.68, 1.0, REI[1] + 0.2]; camMove(t, 46.45, 48.55, pos(al, -6, 9.6, 0.4), pos(al, -5, 9.5, 0.4), al, al, 38); }
    poe('rei', ...REI);
    const kf = ease(t, 46.6, 47.05), kc = ease(t, ...CHAMA_T);
    const AE = vai(VOCE_E, kc);
    P_('s1', ...S1P, { e: fT(46.85, 47.73), look: 0.45, cabeca: 3, ...SOLTO_O, ...falaD(kf) });
    P_('s2', ...S2P, { e: 'sad', look: 0.45, cabeca: 3, ...SOLTO_O });
    P_('rei', ...REI, { e: t < 48.25 ? 'sad' : fT(48.25, 48.55), look: -0.45, ...SOLTO_O, armL: AE.armL, bendL: AE.bendL, ...(kc > 0.85 ? { concha: 'e' } : {}) });
    _grupo = { nome: 'servos e rei', ks: ['s2', 's1', 'rei'], n: 3, cabecas: true };
  } else if (t < 52.45) {
    // ——— 20 · "o sujeito: 'eu te perdoei tudo… e você não teve compaixão também?'": o rei e o SERVO diante dele, pela direita; o rei, SÉRIO e TRISTE (nada de raiva), fala
    //      com a palma esquerda para ele; o servo baixa o rosto ———
    _cena = '20 perdoei'; _foco = ['servo', 'rei']; _alt = 0.25; _fora = false;
    salao();
    { const al = [AL9[0] + 0.09, AL9[1], AL9[2]]; camMove(t, 48.55, 52.45, pos(al, CAM20[0], CAM20[1], CAM20[2]), pos(al, CAM20[3], CAM20[4], CAM20[5]), al, al, 40); }   // [rev · regra 113] o ângulo MUDA claramente do 19 (de frente, baixo e aberto) para o
    //   ALTO em 3/4 pela esquerda (≈ 37° de cima, 44° de lado, o dobro de perto): o servo chamado não "ocupa o lugar" dos dois na tela (eles ficam fora do quadro, à esquerda)
    poe('rei', ...REI);
    const kq = ease(t, 50.4, 50.9);
    P_('rei', ...REI, { e: t < FALA_REI[0] ? 'sad' : fT(...FALA_REI), look: -0.5, ...SOLTO_O, armL: VOCE_E.armL, bendL: VOCE_E.bendL, concha: 'e' });
    P_('servo', ...SV, { e: 'sad', look: 0.45 * (1 - kq), cabeca: 3 * (1 - kq), queixo: 0.4 * kq, ...SOLTO_O });
    _grupo = { nome: 'rei e servo', ks: ['servo', 'rei'], n: 2, cabecas: true };
  } else if (t < 53.95) {
    // ——— 21 · "aí, indignado, ele entrega": o REI de perto, sério e triste (nada de raiva extrema): baixa a palma e vira o rosto para o lado (a sentença) ———
    _cena = '21 entrega'; _foco = ['rei']; _alt = 0.40; _fora = false;
    salao();
    { const al = [REI[0] + 0.33, 1.15, REI[1]]; camMove(t, 52.45, 53.95, pos(al, 10, 4.0, 2.45), pos(al, 9, 3.9, 2.4), al, al, 38); }   // [rev] de cima, como o 10: o piso atrás casa o brilho com o 20 (sem baixar a luz)
    poe('rei', ...REI);
    const kv = ease(t, 53.0, 53.5), kd = ease(t, 52.55, 53.05);
    const AE = angMix(VOCE_E, SOLTO_O, kd);
    P_('rei', ...REI, { e: 'sad', look: lerp(-0.5, 0.3, kv), cabeca: 3 * kv, queixo: 0.2 * kv, ...SOLTO_O, armL: AE.armL, bendL: AE.bendL, ...(kd < 0.15 ? { concha: 'e' } : {}) });
  } else if (t < 56.65) {
    // ——— 22 · "o servo aos torturadores até pagar tudo": o salão, câmera FIXA; o SERVO sai SOZINHO, de cabeça baixa, andando de perfil para a esquerda, para longe do rei
    //      (≥ 1/3 da largura: regra 38) — nada de tortura, guarda, castigo ou prisão ———
    _cena = '22 sai'; _foco = ['servo']; _alt = 0.30; _fora = false;
    salao();
    { const al = [REI[0] - 2.1, 1.0, SV[1]]; camAt(pos(al, 0, 7.75, 0.3), al, 38); }
    poe('rei', ...REI);
    const ka = clamp((t - SAI_T[0]) / (SAI_T[1] - SAI_T[0])), x = lerp(SAI_X[0], SAI_X[1], ka), anda = t > SAI_T[0] && t < SAI_T[1];
    P_('rei', ...REI, { e: 'sad', look: 0.3, cabeca: 3, queixo: 0.2, ...SOLTO_O });
    P_('servo', x, SV[1], { e: 'sad', look: -0.4, queixo: 0.4, cabeca: -3, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    { const P = cards.servo.m.position; _partida = { servo: -proj(P.x, P.y, P.z)[0] }; }   // (r.partida em NDC, como a AUDIT mede a regra 38; o sinal: andar para a esquerda = sair)
    _sai139 = { k: 'servo', ka, x0: SAI_X[0] };
  } else {
    // ——— 23 · "e fica aquele peso no ar de que perdão sem coração vira uma conta que volta pra cobrar.": de volta à ESTRADA, sem moldura, no PÔR DO SOL; PEDRO pensativo
    //      (o rosto baixo, sério), JESUS sereno de olhos abertos; uma LUZ SUAVE cresce ATRÁS dos dois (Deus só como luz: nunca disco, nunca na frente — regras 13/28) ———
    _cena = '23 fim'; _foco = ['pedro', 'jesus']; _alt = 0.30; _fora = true;
    amb('porDoSol'); semNevoa(); hemi.intensity *= SOL_LUZ; key.intensity *= SOL_LUZ; skyMat.uniforms.top.value.lerp(skyMat.uniforms.hor.value, CEU_SOL);
    camMove(t, 56.65, DUR, pos(alPJ, -2, 6.2, -0.72), pos(alPJ, -1, 5.9, -0.72), alPJ, alPJ, 36);   // a câmera BAIXA (0,28 m): atrás do halo fica só o céu (a linha do horizonte, onde o halo satura, passa abaixo dele)
    const kp = ease(t, 57.3, 57.8), kl = ease(t, ...LUZ139_T);
    P_('pedro', ...PD, { e: 'serenoN', look: lerp(0.4, 0.1, kp), queixo: 0.3 * kp, ...SOLTO_O });
    P_('jesus', ...JS, { e: 'serenoN', look: -0.35, ...SOLTO_O });
    for (const k of ['pedro', 'jesus']) { luzAtras(k, 0.47 * kl); contraluzDe(k, 0.39 * kl); }
    glowSemChao();
    if (t >= LUZ139_T[1]) _luzMente = { ks: ['pedro', 'jesus'] };
    _sol = { ks: ['pedro'] };   // (S1 de 137: o céu do pôr do sol acima da cabeça MEDIDO no pixel: quente e com cor)
    _grupo = { nome: 'os dois', ks: ['pedro', 'jesus'], n: 2, cabecas: true };
  }
