  // ——— [137] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // o sábio fala: olhos do serenoN, boca falaN (129/133)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');         // a fala triste-preocupada (132): os dois que discutem, AFLITOS (nada de raiva)
  const alS = [SQ[0] + 0.25, 1.2, SQ[1]];                          // o alvo das câmeras do sábio na casa (entre ele e a escrivaninha)
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta)
  // a MÃO NO OMBRO de 091/133 (aprovada): primeiro sobe junto do PRÓPRIO corpo, depois vai ao OMBRO DESENHADO do outro (OMBRO_DES, regra 188); o cotovelo baixo
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const OD = OMBRO_DES[sd > 0 ? 0 : 1], P = poseCartao(outro, OD[0] + sd * 22, OD[1] - 4).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const s0 = bracoPos(SOLTO_O, sd).mao, mid = [300 + sd * 150, 535], k1 = sm(clamp(k / 0.45)), k2 = sm(clamp((k - 0.45) / 0.55));
    const uu = k < 0.45 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], u, k2), vv = k < 0.45 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], v + pat, k2);
    const D = k >= 1 ? alvo : { ...SOLTO_O, ...ikBaixo(sd, uu, vv) }; if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  // o VASINHO com o broto da escrivaninha: a mão DIREITA do sábio pousa ao lado dele (o "cuidar" da casa) e o ajeita devagar (±1,5 cm)
  const VASO_P = V3(ESCR.x - 0.12, ESCR_H + 0.06, ESCR.z - 0.05);   // a ponta do pergaminho do lado dele (o braço dobrado, abaixo do ombro: nada de braço em T)
  const vasoPose = tt => ({ ...SOLTO_O, ...maoNoB('sabio', 1, VASO_P.clone().add(V3(0.015 * Math.sin(tt * 2.2), 0, 0.012 * Math.cos(tt * 2.2)))) });
  // as mãos POSTAS abaixo da barba (ORA_B de 108), chegando pelo caminho aprovado do gesto (gesto(): o cotovelo baixo, sem salto)
  const oraK = k => ({ ...gesto(ORA_B, k), ...(k > 0.3 ? { ora: true } : {}) });   // (o gesto de orar já começado: as mãos vão às mãos postas)
  // a palma ESQUERDA da fala (FALA_E de 133) só ABRE com a mão já no alto (k > 0,85): no caminho ela passa pelo quadril (D2)
  const falaE = k => { const A = vai(FALA_E, k); return { armL: A.armL, bendL: A.bendL, ...(k > 0.85 ? { concha: 'e' } : {}) }; };
  // a TRANCA: a mão ESQUERDA do sábio na ponta direita da trave (a trave à esquerda dele, na tela: nunca atravessada no tronco)
  // a palma do "não" à altura do PEITO (regra 3) — [rev 1 · o revisor: com dobra133(1, 612) a mão ficava parada no CINTO com o cotovelo para fora (regra 197)]: o braço desce
  //   junto do corpo (o cotovelo logo abaixo do ombro, v ≈ 575) e o antebraço sobe para FORA, a palma de pé ao lado do peito (punho em u 499, v 515: as pontas dos dedos
  //   longe da barba branca — de frente do peito, no meio, elas encostavam na barba: W13/B3)
  const NAO_B = { ...SOLTO_O, ...ikBaixo(1, 499, 515) }, naoB = k => ({ ...arcoA(SOLTO_O, NAO_B, k), ...(k > 0.55 ? { palmas: 'd', palmasK: sm((k - 0.55) / 0.45) } : {}) });
  const casaP = () => portaCasa(ease(t, TRANCA_T[1], TRANCA_T[2]));   // a porta da casa (a MESMA em todos os planos da casa: aberta antes do 17, trancada depois — regra 181)
  // o caminho da mão até a trave: primeiro ABRE para o lado, junto do quadril (u 160, v 560), depois sobe à ponta da trave — em reta direta o cotovelo passava pelo meio do peito ("<")
  const caminhoTranca = (N, k) => { const s0 = bracoPos(SOLTO_O, -1).mao, h = bracoPos({ ...SOLTO_O, ...N }, -1).mao, mid = [160, 560], k1 = sm(clamp(k / 0.5)), k2 = sm(clamp((k - 0.5) / 0.5));
    const u = k < 0.5 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], h[0], k2), v = k < 0.5 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], h[1], k2); return { ...SOLTO_O, ...ikFora(-1, u, v) }; };   // o cotovelo SEMPRE para fora (o mesmo ramo do começo ao fim: regra 48)
  const naTranca = () => { const [u, v] = uvVis('sabio', pontaTranca()); return { ...SOLTO_O, ...ikFora(-1, u, v) }; };

  if (t < 4.6) {
    // ——— 01 · "o sábio tá ali, vivendo de boa, só tentando manter o coração limpo e a vida em ordem.": a CASA do sábio, à noite, a lamparina no nicho; de longe e pela
    //      esquerda (a câmera se aproxima devagar); o SÁBIO, sereno, de pé junto da escrivaninha, CUIDA do vasinho com o broto (a mão pousa nele em "vivendo" e o ajeita);
    //      sorri em "de boa" ———
    _cena = '01 sabio'; _foco = ['sabio']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); casaP();
    camMove(t, 0, 4.6, pos(alS, -26, 5.9, 0.55), pos(alS, -21, 5.2, 0.45), alS, alS, 38);
    const kv = ease(t, ...VASO_T), V = vasoPose(t);
    P_('sabio', ...SQ, { e: t < 1.3 ? 'serenoN' : 'alegre', look: lerp(0.2, 0.45, kv), queixo: 0.3 * kv, ...SOLTO_O, ...(kv > 0 ? reta(SOLTO_O, V, kv) : {}) });
    _borda5.push(['o vaso', [...VASO_M, BROTO2]]);
  } else if (t < 6.45) {
    // ——— 02 · "aí ele olha pra real e manda:": pela DIREITA, mais perto; a mão deixa o vaso, o rosto sai dele e vem para nós em "olha" (5,10) e a palma ESQUERDA se abre para
    //      cima, para quem ouve, em "manda" (6,06) ———
    _cena = '02 manda'; _foco = ['sabio']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); casaP();
    camMove(t, 4.6, 6.45, pos(alS, -16, 4.1, 0.1), pos(alS, -17, 3.95, 0.1), alS, alS, 40);
    const kr = ease(t, 4.75, 5.25), ku = ease(t, 5.05, 5.5), kp = ease(t, 5.75, 6.2);
    const A = kr < 1 ? angMix(vasoPose(t), SOLTO_O, kr) : SOLTO_O;
    P_('sabio', ...SQ, { e: t < 5.6 ? 'alegre' : t < 6.06 ? 'serenoN' : fN(6.06, 6.28), look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ...SOLTO_O, armR: A.armR, bendR: A.bendR, ...falaE(kp) });
  } else if (t < 9.2) {
    // ——— 03 · "'rancor e ira? isso é abominável…": a RUA; o HOMEM de rosto FECHADO (sério, sobrancelhas baixas e tristes: nada de raiva), os braços SOLTOS, olha de lado
    //      para o VIZINHO, mais ao fundo à direita (que olha para outro lado); nenhum gesto ———
    _cena = '03 rancor'; _foco = ['homem', 'vizinho']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [(HM[0] + VZ_LONGE[0]) / 2 - 0.12, 1.0, (HM[1] + VZ_LONGE[1]) / 2];
    camMove(t, 6.45, 9.2, pos(al, 2, 7.0, 0.35), pos(al, 0, 6.7, 0.35), al, al, 38);
    P_('homem', ...HM, { e: 'sad', look: 0.55, cabeca: 4, ...SOLTO_O });
    P_('vizinho', ...VZ_LONGE, { e: 'serenoN', look: 0.45, ...SOLTO_O });
    _grupo = { nome: 'vizinhos', ks: ['homem', 'vizinho'], n: 2, cabecas: true };
  } else if (t < 12.2) {
    // ——— 04 · "e quem corre atrás de vingança, acha a conta chegando": o HOMEM de perto, pelo outro lado; continua olhando de lado, fechado; em "conta chegando" (11,34) o
    //      peso cai sobre ele: baixa o rosto, triste ———
    _cena = '04 conta'; _foco = ['homem']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [HM[0], 1.2, HM[1]];
    camMove(t, 9.2, 12.2, pos(al, 16, 3.9, 0.1), pos(al, 13, 3.7, 0.1), al, al, 36);
    const kb = ease(t, 11.3, 11.75);
    P_('homem', ...HM, { e: 'sad', look: 0.55 * (1 - kb) + 0.15 * kb, cabeca: 4 * (1 - kb), queixo: 0.35 * kb, ...SOLTO_O });
    P_('vizinho', ...VZ_LONGE, { e: 'serenoN', look: 0.45, ...SOLTO_O });
  } else if (t < 14.15) {
    // ——— 05 · "e ele cutuca bem onde dói:": o SÁBIO, de frente, mais perto; fala com a palma ESQUERDA aberta para cima, para quem ouve; acena devagar em "dói" (13,67) ———
    _cena = '05 cutuca'; _foco = ['sabio']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); casaP();
    { const a5 = [SQ[0] + 0.3, 1.2, SQ[1]]; camMove(t, 12.2, 14.15, pos(a5, -9, 4.9, 0.05), pos(a5, -7, 4.7, 0.05), a5, a5, 34); }
    const kp = ease(t, 12.5, 12.95);
    P_('sabio', ...SQ, { e: t < 12.62 ? 'serenoN' : fN(12.62, 13.91), look: 0, ergue: 0.08, aceno: pulsoAc(t, [13.62], 5, 0.45), ...SOLTO_O, ...falaE(kp) });
  } else if (t < 18.65) {
    // ——— 06 · "'pera… se tu guarda rancor de alguém, como é que tu vai pedir cura e perdão pra deus?'": o HOMEM TENTA ORAR: as mãos se juntam (postas, abaixo do queixo)
    //      em "guarda" e o rosto se ergue para o alto em "pedir" (16,80); em "perdão" (17,37) o olhar DESVIA para o lado do vizinho e volta, inquieto, as mãos ainda postas ———
    _cena = '06 tenta'; _foco = ['homem']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [HM[0], 1.2, HM[1]];
    camMove(t, 14.15, 18.65, pos(al, -10, 4.2, 0.15), pos(al, -6, 3.9, 0.15), al, al, 36);
    const ko = ease(t, ...ORA_T), ku = ease(t, 16.4, 16.9), kd = ease(t, DESVIA_T - 0.1, DESVIA_T + 0.3), kv = ease(t, 17.95, 18.35);
    const lk = 0.55 * kd;   // o olhar vai ao lado do vizinho e fica (inquieto: a cabeça gira junto)
    P_('homem', ...HM, { e: 'sad', look: t < 16.4 ? 0.15 * (1 - ku) : lk, cabeca: 5 * kd, ergue: 0.16 * ku * (1 - 0.6 * kd), queixo: 0.3 * (1 - ease(t, 14.4, 14.9)), ...oraK(ko) });
  } else if (t < 22.0) {
    // ——— 07 · "e fica aquele silêncio de 'ha… verdade'.": o SÁBIO, QUIETO (boca fechada, as mãos soltas), vira o rosto devagar para longe e baixa o rosto um pouco;
    //      um aceno lento em "verdade" (21,14) ———
    _cena = '07 silencio'; _foco = ['sabio']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); casaP();
    const a7 = [alS[0] + 0.12, alS[1], alS[2]];   // [rev 1] a escrivaninha INTEIRA no quadro (saía cortada na borda direita no fim do plano)
    camMove(t, 18.65, 22.0, pos(a7, -30, 6.0, 0.2), pos(a7, -28, 5.8, 0.2), a7, a7, 36);
    const kq = ease(t, 18.85, 19.6);
    P_('sabio', ...SQ, { e: 'serenoN', look: 0.45 * kq, cabeca: 5 * kq, queixo: 0.25 * kq, aceno: pulsoAc(t, [21.1], 5, 0.5) });
    if (t > 19.6) _quieto = { k: 'sabio', longe: 1 };
  } else if (t < 26.4) {
    // ——— 08 · "do nada ele puxa a lembrança do fim: 'lembra da morte, da destruição…": a ESTRADA no PÔR DO SOL (o céu do fim do dia atrás dele: o "fim" é o fim do dia);
    //      o SÁBIO, sereno, ergue o rosto devagar para o céu; nada de morte, túmulo ou destruição na tela ———
    _cena = '08 fim'; _foco = ['sabio']; _alt = 0.40; _fora = true;
    amb('porDoSol'); semNevoa(); hemi.intensity *= SOL_LUZ; key.intensity *= SOL_LUZ; skyMat.uniforms.top.value.lerp(skyMat.uniforms.hor.value, CEU_SOL);
    const al = [SS[0], 1.15, SS[1]];
    camMove(t, 22.0, 26.4, pos(al, 8, 5.4, -0.1), pos(al, 4, 5.0, -0.1), al, al, 38);
    const ku = ease(t, 23.0, 24.0);
    P_('sabio', ...SS, { e: 'serenoN', look: -0.35 * ku, cabeca: -3 * ku, ergue: 0.14 * ku });
    _sol = { ks: ['sabio'] };
  } else if (t < 29.1) {
    // ——— 09 · "então para de odiar, fica nos mandamentos": de perto, pelo outro lado; o sábio volta o rosto para nós e fala com a palma ESQUERDA aberta para cima ———
    _cena = '09 mandamentos'; _foco = ['sabio']; _alt = 0.40; _fora = true;
    amb('porDoSol'); semNevoa(); hemi.intensity *= SOL_LUZ; key.intensity *= SOL_LUZ; skyMat.uniforms.top.value.lerp(skyMat.uniforms.hor.value, CEU_SOL);
    const al = [SS[0], 1.2, SS[1]];
    camMove(t, 26.4, 29.1, pos(al, 22, 3.9, 0.5), pos(al, 19, 3.7, 0.5), al, al, 36);
    const ku = ease(t, 26.5, 27.0), kp = ease(t, 26.75, 27.2);
    P_('sabio', ...SS, { e: t < 26.91 ? 'serenoN' : fN(26.91, 29.08), look: -0.35 * (1 - ku), cabeca: -3 * (1 - ku), ergue: 0.14 * (1 - ku) + 0.06 * ku, ...SOLTO_O, ...falaE(kp) });
    _sol = { ks: ['sabio'] };
  } else if (t < 31.5) {
    // ——— 10 · "e não fica anotando a falha dos outros".": a RUA; o HOMEM conta nos dedos APONTANDO para o vizinho (o indicador na direção do antebraço, a mão na linha
    //      ombro → vizinho), uma batidinha por falha; em "outros" (30,80) ABAIXA a mão, devagar ———
    _cena = '10 anota'; _foco = ['homem', 'vizinho']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [(HM[0] + VZ_LONGE[0]) / 2, 1.0, (HM[1] + VZ_LONGE[1]) / 2];
    camMove(t, 29.1, 31.5, pos(al, 8, 7.2, 0.3), pos(al, 6, 7.0, 0.3), al, al, 38);
    poe('homem', ...HM); poe('vizinho', ...VZ_LONGE); const Hs = poseCartao('homem', OMBRO[1], 455); const Vh = poseCartao('vizinho', 300, 470);
    const kd = ease(t, ...DEDO_T), ka = ease(t, ...ABAIXA_T), bat = pulsoAc(t, CONTA_TS, 0.012, 0.3);
    const alvoP = Hs.clone().add(Vh.clone().sub(Hs).normalize().multiplyScalar(0.42)).add(V3(0, bat - 0.1, 0));   // a mão à altura do PEITO (v 480–640: a AUDIT herdada de 070)
    const AP = { ...SOLTO_O, ...maoNoB('homem', 1, alvoP), concha: 'd' };
    P_('homem', ...HM, { e: 'sad', look: 0.55, cabeca: 4, ...SOLTO_O, ...(ka > 0 ? angMix(AP, SOLTO_O, ka) : reta(SOLTO_O, AP, kd)), ...(kd > 0.85 && ka < 0.15 ? { concha: 'd' } : {}) });
    P_('vizinho', ...VZ_LONGE, { e: 'serenoN', look: 0.45, ...SOLTO_O });
    if (t < ABAIXA_T[0]) _aponta = { k: 'homem', alvo: 'vizinho', side: 1, desde: DEDO_T[1] + 0.02 };   // (a AUDIT herdada de 070: a palma aberta, nunca o dedo, o cotovelo abaixo do ombro, a mão no peito e do lado do vizinho)
    _grupo = { nome: 'vizinhos', ks: ['homem', 'vizinho'], n: 2, cabecas: true };
  } else if (t < 33.5) {
    // ——— 11 · "aí ele vira pra treta e fala reto:": na RUA, o SÁBIO de perto; ele VIRA o rosto para o lado da briga (os dois, fora do quadro, à esquerda e à direita) ———
    _cena = '11 vira'; _foco = ['sabio']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [BRIGA.sabio[0], 1.2, BRIGA.sabio[1]];
    camMove(t, 31.5, 33.5, pos(al, 4, 3.6, 0.05), pos(al, 2, 3.45, 0.05), al, al, 34);
    const kv = ease(t, 31.8, 32.3), kf = ease(t, 32.6, 33.05);
    P_('sabio', ...BRIGA.sabio, { e: 'serenoN', look: lerp(0, -0.45, kv) * (1 - kf), cabeca: -4 * kv * (1 - kf), ergue: 0.06 });
  } else if (t < 36.4) {
    // ——— 12 · "'não alimenta contenda, porque isso vira pecado',": mais aberto; os dois VIZINHOS discutem DE LONGE (as bocas da fala triste, aflitos, a palma da fala
    //      para cima — nada de raiva, nenhum punho); o SÁBIO no meio abre as DUAS palmas, uma para cada lado, em "contenda" (34,30); os dois se calam e baixam o rosto ———
    _cena = '12 contenda'; _foco = ['homem', 'sabio', 'vizinho']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX, 1.0, 0.35];
    camMove(t, 33.5, 36.4, pos(al, 0, 8.6, 0.4), pos(al, -2, 8.3, 0.4), al, al, 40);
    const ka = ease(t, ...ABRE_T), kc = ease(t, 34.9, 35.4), kr = ease(t, 35.85, 36.3);   // as palmas do sábio se abrem e, depois de "pecado", voltam (reta: a mão desce em linha, sem W)
    const fH = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) }, fV = { ...SOLTO_O, ...ikBaixo(1, 480, 560) };   // cada um fala com a mão de FORA (longe das palmas do sábio no meio: regra 121)
    const kh = ease(t, 33.55, 33.95) * (1 - kc);
    P_('homem', ...BRIGA.homem, { e: t < 34.9 ? fT(33.55, 34.85) : 'sad', look: 0.55, cabeca: 3 * (1 - kc), queixo: 0.25 * kc, ...(() => { const A = vai(fH, kh); return { armL: A.armL, bendL: A.bendL }; })(), ...(kh > 0.85 ? { concha: 'e' } : {}) });
    P_('vizinho', ...BRIGA.vizinho, { e: t < 34.9 ? fT(33.7, 34.85) : 'sad', look: -0.55, cabeca: -3 * (1 - kc), queixo: 0.25 * kc, ...(() => { const A = vai(fV, kh); return { armR: A.armR, bendR: A.bendR }; })(), ...(kh > 0.85 ? { concha: 'd' } : {}) });
    P_('sabio', ...BRIGA.sabio, { e: t < 34.3 ? 'serenoN' : fN(34.3, 35.8), look: 0, ergue: 0.06, ...naoB(ka * (1 - kr)) });   // a PALMA do "não" aprovada (124/129/133) sobe entre os dois em "contenda" e desce depois de "pecado" (as duas palmas abertas liam W/"<" na AUDIT)
    _briga = ['homem', 'vizinho'];   // (G1 herdada: briga sem golpe, nada de raiva)
    _grupo = { nome: 'contenda', ks: ['homem', 'sabio', 'vizinho'], n: 3, cabecas: true };
  } else if (t < 38.45) {
    // ——— 13 · "e completa tipo alerta máximo:": o SÁBIO de perto, pela direita, sério; a PALMA do "não" (aprovada de 124/129/133) sobe à frente do peito em "alerta" (37,44) ———
    _cena = '13 alerta'; _foco = ['sabio']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [BRIGA.sabio[0], 1.2, BRIGA.sabio[1]];
    camMove(t, 36.4, 38.45, pos(al, 22, 3.7, 0.05), pos(al, 19, 3.55, 0.05), al, al, 34);
        P_('sabio', ...BRIGA.sabio, { e: t < 37.44 ? 'serenoN' : fN(37.44, 38.3), look: 0, ergue: 0.06, ...naoB(ease(t, 37.2, 37.65)) });
    _naoOk = 'sabio';
  } else if (t < 40.78) {
    // ——— 14 · "'a língua do caluniador derruba gente,": noutro trecho da rua, o CALUNIADOR se inclina e COCHICHA ao ouvido do VIZINHO (as cabeças com vão); o vizinho
    //      arregala os olhos e o rosto cai, preocupado, em "derruba" (39,84) ———
    _cena = '14 cochicho'; _foco = ['vizinho', 'falador']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(COCHICHO.vizinho[0] + COCHICHO.falador[0]) / 2, 1.2, 0.5];
    camMove(t, 38.45, 40.78, pos(al, 6, 5.5, 0.0), pos(al, 3, 5.3, 0.0), al, al, 36);
    const kl = ease(t, 38.5, 39.0), kv = ease(t, 39.7, 40.1);
    P_('vizinho', ...COCHICHO.vizinho, { e: t < 39.8 ? 'serenoN' : 'sad', look: 0.2 + 0.25 * kv, queixo: 0.2 * kv, ...SOLTO_O });
    P_('falador', ...COCHICHO.falador, { e: t > 38.9 && t < 40.4 ? fala(t, 38.9, 40.4, 'falaN', 'serenoN') : 'serenoN', look: -0.5, cabeca: -8 * kl, ...SOLTO_O });   // (sem lean: inclinado, o turbante encostava na cabeça dele — regra 195)
    _cochicho = { de: 'falador', para: 'vizinho' };
    _grupo = { nome: 'cochicho', ks: ['vizinho', 'falador'], n: 2, cabecas: true };
  } else if (t < 41.85) {
    // ——— 15 · "separa amigos,": diante do muro liso da rua, câmera FIXA; o HOMEM e o VIZINHO, lado a lado, se viram e se AFASTAM um do outro (cada um para o seu lado, os
    //      rostos virados para longe) em "separa amigos" ———
    _cena = '15 separa'; _foco = ['homem', 'vizinho']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [(AMIGOS0.homem[0] + AMIGOS0.vizinho[0]) / 2, 1.0, AMIGOS0.homem[1]];
    camAt(pos(al, 0, 8.2, 0.0), al, 40);   // a câmera BAIXA (1,0 m): as casas do fundo ficam abaixo do topo das cabeças na tela (regra 109)
    const ka = clamp((t - AFASTA_T[0]) / (AFASTA_T[1] - AFASTA_T[0])), dx = AMIGOS_D * ka, anda = t > AFASTA_T[0] && t < AFASTA_T[1], kv = ease(t, 40.8, 41.0);
    P_('homem', AMIGOS0.homem[0] - dx, AMIGOS0.homem[1], { e: 'sad', look: lerp(0.4, -0.55, kv), cabeca: lerp(3, -4, kv), ...(anda ? passo(t, 6.5) : {}) });
    P_('vizinho', AMIGOS0.vizinho[0] + dx, AMIGOS0.vizinho[1], { e: 'sad', look: lerp(-0.4, 0.55, kv), cabeca: lerp(-3, 4, kv), ...(anda ? passo(t, 6.5, 1.3) : {}) });
    _afasta = { ks: ['homem', 'vizinho'], dx };
    _grupo = { nome: 'amigos', ks: ['homem', 'vizinho'], n: 2, cabecas: true };
  } else if (t < 43.05) {
    // ——— 16 · "arruína casas…": [rev 1 · o revisor: o vão escuro da rua com o glow em ovo lia TÚMULO/gruta, e o glow tinha borda dura] DENTRO de uma casa (a sala com a
    //      porta de madeira e a tranca, recursos aprovados do 18: regra 191); o VIZINHO, que acabou de se afastar do amigo, está em casa, triste; a LUZ DA CASA BAIXA devagar
    //      em "arruína casas" (41,88–42,74) e ele baixa o rosto — nada é destruído, nenhum glow ———
    _cena = '16 casa'; _foco = ['vizinho']; _alt = 0.30; _fora = false;
    casa(); penaPousada(); casaP();
    const kd = ease(t, ...LUZ_PORTA_T), fl = CASA_16L * lerp(1, CASA_16, kd); hemi.intensity *= fl; key.intensity *= fl;   // (a sala começa CLARA: o corte 15 → 16 sem salto de brilho; baixa a 78%)
    const al = [DX + 0.6, 1.15, DZ + 0.45];   // a porta INTEIRA no quadro (K8) e o vizinho ao lado dela
    camMove(t, 41.85, 43.05, pos(al, -4, 6.8, 0.1), pos(al, -3, 6.6, 0.1), al, al, 40);
    poe('vizinho', ...VZ16); const kb = ease(t, 42.2, 42.7);
    P_('vizinho', ...VZ16, { e: 'sad', look: -0.45 * (1 - kb), cabeca: -3 * (1 - kb), queixo: 0.3 * kb, ...SOLTO_O });
    _luzCasa = { k: kd };
  } else if (t < 46.0) {
    // ——— 17 · "cai mais gente por causa de palavra do que por espada".": o HOMEM sozinho na rua, de perto, triste; baixa o rosto em "palavra" (44,45) — nenhuma espada,
    //      nenhuma arma ———
    _cena = '17 palavra'; _foco = ['homem']; _alt = 0.40; _fora = true;
    amb('roma');
    const X = HM[0], al = [X, 1.2, HM[1]];   // noutro trecho da rua (longe da porta)
    camMove(t, 43.05, 46.0, pos(al, -14, 3.8, 0.1), pos(al, -11, 3.6, 0.1), al, al, 34);
    const kb = ease(t, 44.3, 44.8);
    P_('homem', X, HM[1], { e: 'sad', look: -0.55 * (1 - kb), cabeca: -4 * (1 - kb), queixo: 0.35 * kb });
  } else if (t < 49.6) {
    // ——— 18 · "ele ainda solta: 'tranca a boca como quem põe ferrolho na porta,": a CASA do sábio, a PORTA de folha fechada; o SÁBIO, de BOCA FECHADA, leva a mão
    //      ESQUERDA à ponta da TRANCA em "tranca" (47,17) e corre a trave pelos suportes até o meio da porta ("ferrolho na porta", 48,49–49,14) ———
    _cena = '18 tranca'; _foco = ['sabio']; _alt = 0.30; _fora = false;
    casa(); penaPousada(); casaP();
    const al = [DX + 0.5, 1.15, DZ + 0.4];   // a ponta esquerda da trave trancada e o sábio inteiros, a ≥ 5% das bordas; o nicho da lamparina (à esquerda da porta) FORA do quadro (K5)
    camMove(t, 46.0, 49.6, pos(al, 3, 7.4, 0.1), pos(al, 1, 7.2, 0.1), al, al, 40);
    poe('sabio', ...SP); const km = ease(t, 46.75, TRANCA_T[0]), kr = ease(t, 49.12, 49.5), N = naTranca(), R = kr > 0 ? angMix(N, SOLTO_O, kr) : km < 1 ? angMix(SOLTO_O, N, km) : N;   // a mão SOLTA a trave depois de "porta" (49,14) e volta para o lado do corpo
    P_('sabio', ...SP, { e: 'serenoN', look: -0.45 * ease(t, 46.3, 46.8), cabeca: -3 * ease(t, 46.3, 46.8), ...SOLTO_O, armL: R.armL, bendL: R.bendL });
    if (km >= 1 && kr <= 0) segura('tranca', 'sabio', -1, pontaTranca(), '#d0a066');
    _borda5.push(['a tranca', [TRANCA]]);
  } else if (t < 53.4) {
    // ——— 19 · "vigia o que tu fala, senão tu mesmo cai na armadilha da tua língua'.": mais perto, pela outra lado; a mão SOLTA a trave (a porta trancada atrás dele),
    //      o sábio, de BOCA FECHADA, vem para nós e acena devagar em "vigia" (49,76) e em "língua" (52,86) ———
    _cena = '19 vigia'; _foco = ['sabio']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); casaP(); hemi.intensity *= CASA_18; key.intensity *= CASA_18;
    const al = [SP[0] + 0.22, 1.2, SP[1]];   // o sábio à esquerda do centro: a porta (1,3 m à esquerda dele) fica INTEIRA fora do quadro (nada de folha fatiada na borda)
    camMove(t, 49.6, 53.4, pos(al, -14, 4.2, 0.05), pos(al, -11, 4.0, 0.05), al, al, 36);
    poe('sabio', ...SP); const ku = ease(t, 49.7, 50.2);
    P_('sabio', ...SP, { e: 'serenoN', look: -0.45 * (1 - ku), cabeca: -3 * (1 - ku), aceno: pulsoAc(t, [49.8, 52.85], 5, 0.5), ...SOLTO_O });
  } else if (t < 55.4) {
    // ——— 20 · "e fecha simples, sem cena:": a RUA no fim da tarde; o HOMEM e o VIZINHO frente a frente, sérios; se olham ———
    _cena = '20 frente'; _foco = ['homem', 'vizinho']; _alt = 0.30; _fora = true;
    amb('roma');
    hemi.intensity *= 1 - RUA_ESCURO * 0.3; key.intensity *= 1 - RUA_ESCURO * 0.3;
    const al = [(PAZ.homem[0] + PAZ.vizinho[0]) / 2, 1.3, (PAZ.homem[1] + PAZ.vizinho[1]) / 2];
    camMove(t, 53.4, 55.4, pos(al, 8, 7.4, -0.3), pos(al, 6, 7.2, -0.3), al, al, 34);
    P_('homem', ...PAZ.homem, { e: 'sad', look: 0.6, cabeca: 3 * ease(t, 53.6, 54.1) });
    P_('vizinho', ...PAZ.vizinho, { e: 'sad', look: -0.6, cabeca: -3 * ease(t, 53.6, 54.1) });
    _grupo = { nome: 'paz', ks: ['homem', 'vizinho'], n: 2, cabecas: true };
  } else if (t < 57.45) {
    // ——— 21 · "'perdoa a injustiça do teu próximo…": de frente, mais perto; o HOMEM põe a mão no OMBRO do vizinho em "perdoa" (55,48); os dois sorriem em "próximo" (56,87) ———
    _cena = '21 perdoa'; _foco = ['homem', 'vizinho']; _alt = 0.40; _fora = true;
    amb('roma');
    hemi.intensity *= 1 - RUA_ESCURO * 0.3; key.intensity *= 1 - RUA_ESCURO * 0.3;
    const al = [(PAZ.homem[0] + PAZ.vizinho[0]) / 2, 1.3, (PAZ.homem[1] + PAZ.vizinho[1]) / 2];
    camMove(t, 55.4, 57.45, pos(al, -12, 5.6, -0.3), pos(al, -10, 5.45, -0.3), al, al, 34);
    const ko = ease(t, ...OMB137_T), ks = ease(t, 56.55, 56.95), kb = ease(t, 56.95, 57.43);   // a mão no ombro VOLTA ao lado do corpo depois de "próximo" (o 21 começa com as mãos soltas)
    P_('vizinho', ...PAZ.vizinho, { e: t < 56.75 ? 'sad' : 'serenoSorri', look: -0.6, cabeca: -3 + 3 * ks });
    poe('homem', ...PAZ.homem);
    P_('homem', ...PAZ.homem, { e: t < 56.75 ? 'sad' : 'serenoSorri', look: 0.6, cabeca: 3, ...(kb > 0 ? (() => { const o0 = _ombro, c0 = _consolo, M = maoOmbro('homem', 'vizinho', 1, 1, 0, 10); _ombro = o0; _consolo = c0; const A = angMix({ ...SOLTO_O, ...M }, SOLTO_O, kb); return { armR: A.armR, bendR: A.bendR }; })() : maoOmbro('homem', 'vizinho', 1, ko, 0, 10)) });   // [rev 1] a VOLTA por ângulos (angMix: o cotovelo não cruza o corpo; pelo caminho da ida a mão fazia "<" no cinto por 4–6 quadros)
    _grupo = { nome: 'paz', ks: ['homem', 'vizinho'], n: 2, cabecas: true };
  } else {
    // ——— 22 · "porque quando tu ora, tu quer misericórdia também".": o HOMEM ORA de mãos postas, os olhos fechados, o rosto erguido; uma LUZ SUAVE cresce ATRÁS dele
    //      (nunca disco, nunca na frente: regras 13/28) ———
    _cena = '22 ora'; _foco = ['homem']; _alt = 0.40; _fora = true;
    amb('roma');
    hemi.intensity *= 1 - RUA_ESCURO; key.intensity *= 1 - RUA_ESCURO;
    const al = [ORA_P[0], 1.2, ORA_P[1]];
    camMove(t, 57.45, DUR, pos(al, 16, 3.9, 0.05), pos(al, 13, 3.7, 0.05), al, al, 36);
    const ko = ease(t, 57.5, 58.4), kf = ease(t, 58.05, 58.35), kl = ease(t, ...LUZ137_T); _ora = kf > 0;
    P_('homem', ...ORA_P, { e: t < 57.55 ? 'serenoSorri' : 'sereno', look: 0, ergue: 0.14 * kf, ...oraK(ko) });
    luzAtras('homem', kl); contraluzDe('homem', kl); glowSemChao();
    if (t >= LUZ137_T[1]) _luzMente = { ks: ['homem'] };
    _ora137 = { k: 'homem' };
  }
