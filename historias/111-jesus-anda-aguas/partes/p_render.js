  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const AGUA_T = '#5a88c8', AGUA_N = '#4470b8';   // a cor do lago: uma de tarde (01–03) e uma de noite (04–25): regra 160
  const BX = XN, BZ = ZN;
  // quem está no barco: NO_BARCO (dx, dz) → [x, z, y do convés]; p = poses; ks = quem desenhar
  const tripula = (p, ks = Object.keys(NO_BARCO), auto = true) => { const LL = Object.fromEntries(ks.map(k => [k, noBarco(k)]));
    if (!auto) { for (const k of ks) P_(k, LL[k][0], LL[k][1], { ...(p[k] || {}) }, LL[k][2]); return new Set(ks); }
    return grupo(LL, { luz: L, base: { e: 'serenoN', look: 0 }, p, posFn: (k) => LL[k] }); };
  const tempestade = (t, cx, cz, k, livres = []) => { ondas(t, cx, cz, k, livres); vento(t, cx, cz, k); respingos(t, k); };
  if (t < 3.42) {
    // ——— 01 · "jesus tá vindo de um dia insano alimentando a multidão": a BEIRA do lago ao entardecer; Jesus na areia, cansado e sereno; atrás, o POVO satisfeito
    //      (a mesma multidão de 099/107), atrás e à direita, olhando para ele; a câmera se aproxima devagar ———
    _cena = '01 multidao'; _foco = ['jesus', 'a1', 'velho', 'a2']; _alt = 0.25; _prot = 'jesus';
    amb('tardeL'); aguaEm(t, AGUA_T);
    const al = [LX + 0.2, 1.0, SH + 4.3]; camAt(pos(al, 2, 8.8, 1.2), al, 40);
    P_('jesus', ...JB, { e: 'serenoN', look: 0, queixo: 0.12 });
    grp(POVO, { a1: { e: 'alegre', look: -0.3, ...BORDA }, velho: { e: 'alegre', look: -0.4, ...BORDA }, a2: { e: 'alegre', look: -0.45, ...BORDA } });
    _grupo = { nome: 'a multidão', ks: ['a1', 'velho', 'a2'], n: 3 };
  } else if (t < 5.96) {
    // ——— 02 · "e, antes de tudo mudar, ele só quer um tempo sozinho": o MONTE ao entardecer, câmera FIXA: Jesus SOZINHO sobe a trilha da direita para a esquerda
    //      (≥ 1/3 da largura: regras 10/38), o lago lá embaixo ———
    _cena = '02 sobe'; _foco = ['jesus']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const xm = (XT0 + XT1) / 2, al = [xm, montePe(xm) + 0.95, ZT]; camAt(pos(al, 0, 7.0, 0.25), al, 36);
    const q = clamp((t - 3.42) / 2.56), x = lerp(XT1, XT0, q);
    P_('jesus', x, ZT, { e: 'serenoN', look: -0.35, ...passo(t, 6.0) }, montePe(x));
    _partida = { jesus: proj(x, montePe(x) + 1.0, ZT)[0] };
  } else if (t < 8.14) {
    // ——— 03 · "pra orar no monte.": Jesus no alto, de perto, sozinho; junta as mãos BAIXAS (longe da barba: regra 199) e ora de olhos fechados (reverente) ———
    _cena = '03 ora'; _foco = ['jesus']; _alt = 0.40; _ora = t > 6.9 && t < 7.75;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const yo = montePe(XO); closeA([XO, ZT], 5.96, 8.14, -8, -5, 3.3, 3.05, yo + 1.25, 34, 0.0);
    const kj = ease(t, 6.25, 6.8) - ease(t, 7.6, 8.05);   // as mãos se soltam e descem no fim de "monte." (no 04 elas estão baixas: regra 81)
    P_('jesus', XO, ZT, { e: t < 6.95 || t > 7.75 ? 'serenoN' : 'reverente', look: 0, queixo: 0.18 * ease(t, 6.7, 7.0), ...oraJ(kj) }, yo);
  } else if (t < 9.0) {
    // ——— 04 · "ele insiste": Jesus na areia, mais perto, ao entardecer; ESTENDE a mão direita, palma para cima, para a direita (para o barco, fora do quadro): "vão na frente" ———
    _cena = '04 insiste'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const JS = [LX + 0.2, SH + 0.6], al = [JS[0] + 0.2, 1.2, JS[1]]; camAt(pos(al, -18, 4.6, 0.2), al, 38);
    P_('jesus', ...JS, { e: t < 8.4 ? 'serenoN' : fC(8.4, 8.98), look: 0.5, cabeca: 3, ...reta(SOLTO_O, VAI_JD, ease(t, 8.3, 8.7)) }); if (t > 8.4) _falam.push('jesus');
  } else if (t < 10.4) {
    // ——— 04b · "pros discípulos entrarem no barco e irem na frente,": o BARCO na beira com Pedro, d3 e d4 no convés, olhando para Jesus (à esquerda, fora do quadro);
    //      em "irem" o barco começa a se afastar ———
    // [rev 1] 04b só até "barco" (10,4): os três ENTRAM/estão no barco, de perto; o barco BOIA (água entre a areia e o casco)
    _cena = '04b barco'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);   /* [rev 1 · regra 160] ainda é TARDE (a mesma luz do 04); a noite chega aos poucos no 05 */
    const sai = 0, bx = LX + 2.0 + sai, bz = SH - 2.1 - 0.35 * sai;   /* [rev 1 · regra 107] o barco BOIA: água entre a areia e o casco */ barcoEm(bx, bz, t, 0.15);
    const al = [bx, 1.15, bz]; camAt(pos(al, -14, 8.0, 1.0), al, 40);
    tripula({ pedro: { e: 'serenoN', look: -0.45, ...BORDA }, d3: { e: 'serenoN', look: -0.5, ...BORDA }, d4: { e: 'serenoN', look: -0.4, ...BORDA } }, undefined, false);
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3', 'd4'], n: 3 };
  } else if (t < 11.68) {
    // ——— 04c · "e irem na frente,": [rev 2 · regras 7/38/51/112/173] câmera FIXA e perto, o barco de PERFIL: ele PARTE e atravessa ≥ 1/3 da largura (da esquerda para a
    //      direita, o sentido do lago); Pedro e d3 a bordo com ≥ 25% (d4 fica fora do quadro, à esquerda, como no 06); ainda a luz da tarde, a noite começa a cair
    _cena = '04c partem'; _foco = ['pedro', 'd3']; _alt = 0.25;
    const kn0 = 0.15 * ease(t, 10.6, 11.68); amb('tardeL', 'noite', kn0); aguaEm(t, mixc(AGUA_T, AGUA_N, kn0));   /* a noite começa a cair já aqui (≤ 30 de brilho no corte) */
    const S04 = 1.3, sai = S04 * ease(t, 10.45, 11.66), bx = LX + 2.0 + sai, bz = SH - 2.1; barcoEm(bx, bz, t, 0.15);
    NO_BARCO.d3 = [-0.42, -0.05]; NO_BARCO.pedro = [0.42, 0.05];
    const al = [LX + 2.0 + S04 / 2, 0.85, SH - 2.1]; camAt(pos(al, 196, 7.9, 0.95), al, 40);   // do lado do LAGO: a margem fica ao fundo (a areia não toma o pé do quadro)
    tripula({ pedro: { e: 'serenoN', look: 0.4, ...BORDA }, d3: { e: 'serenoN', look: 0.4, ...BORDA } }, ['pedro', 'd3'], false);
    _partida = { barco: proj(bx, 1.0, bz)[0] }; _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3'], n: 2 };   // (o barco é maior que o quadro em todo plano: o objeto-chave declarado é a onda do 06)
  } else if (t < 15.0) {
    // ——— 05 · "e do nada já é noite, o barco tá longe da margem": a NOITE (azul-escuro, nunca cinza); o barco sozinho no meio do lago, a outra margem é só uma linha
    //      escura lá longe; o vento começa (ondas pequenas); d4 rema, Pedro e d3 preocupados ———
    _cena = '05 noite'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.13; scene.fog.near = 40; scene.fog.far = 420;
    const kn = 0.15 + 0.85 * clamp((t - 11.68) / 3.2); amb('tardeL', 'noite', kn); aguaEm(t, mixc(AGUA_T, AGUA_N, kn));   /* [rev 1] a tarde vira NOITE aos poucos (≤ 30 de brilho em 0,5 s) */
    const mar = 0.35 + 0.25 * ease(t, 12.5, 15.0); barcoEm(BX, BZ, t, mar);
    const al = [BX, 1.0, BZ]; camMove(t, 11.68, 15.0, pos(al, 4, 12.6, 1.8), pos(al, 4, 11.6, 1.6), al, al, 40);
    const ep = 'serenoN'; tripula({ pedro: { e: ep, look: -0.3, ...BORDA }, d3: { e: ep, look: -0.5, ...BORDA }, d4: { e: ep, look: 0.3, ...BORDA } }, undefined, false);   /* [rev 1 · regras 7/51/64] plano GERAL: ninguém reage nem rema */
    ondas(t, BX, BZ, 0.35 * mar); vento(t, BX, BZ, 0.4 * ease(t, 13.5, 15.0));
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3', 'd4'], n: 3, geral: 'de longe (o barco sozinho no meio do lago: plano de lugar, sem verbo)' };
  } else if (t < 18.0) {
    // ——— 06 · "e o vento tá contra, as ondas batendo sem dó.": a TEMPESTADE (ondas que crescem, o vento em traços, os respingos na proa, o barco balança); com medo, mas
    //      nada assustador: Pedro e d3 seguram a borda, d4 rema ———
    _cena = '06 ondas'; _foco = ['pedro', 'd3']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N);
    barcoEm(BX, BZ, t, 1);
    NO_BARCO.d3 = [-0.38, -0.05]; NO_BARCO.pedro = [0.45, 0.05];   // [rev 1] os três mais à esquerda: o estouro da onda cabe à direita, dentro do quadro
    const al = [BX + 0.55, 1.0, BZ]; camAt(pos(al, -16, 7.4, 1.0), al, 40);   // [rev 1] Pedro e d3 (d4 fica fora do quadro, à esquerda), mais perto: a parte acima da borda ≥ 25%
    const em6 = t < 15.45 ? 'serenoN' : 'medo';   // [rev 1 · regra 81] a expressão não salta no corte: o medo chega DENTRO do plano
    tripula({ pedro: { e: em6, look: 0.2, ...BORDA }, d3: { e: em6, look: -0.3, ...BORDA } }, ['pedro', 'd3'], false);   /* [rev 1] sem o remo (lia como bengala) */
    tempestade(t, BX, BZ, 1);
    // [rev 1 · regras 8/29/88] "as ondas BATENDO" (16,48): uma CRISTA grande vem e bate no costado (perto da câmera) e a água estoura em leque, dentro do quadro
    { const kc = ease(t, 16.0, 16.48), kb = ease(t, 16.48, 16.95), xf = BX + 0.8, zf = lerp(BZ + 2.4, BZ + 1.15, kc), hf = 0.12 + 0.62 * kc * (1 - kb);
      if (hf > 0.13) { ONDA_1.visible = true; ONDA_1.position.set(xf, -0.02, zf); ONDA_1.scale.set(0.42, hf * 1.1, 0.4); ONDA_1.updateMatrixWorld(true); if (kc > 0.85 && hf > 0.5) _obj = ['a onda', [ONDA_1]]; }
      estouro(t, xf + 0.18, 0.45, BZ + 0.95, 16.46); }
  } else if (t < 20.2) {
    // ——— 07 · "aí, na madrugada, eles olham": Pedro e d3 de perto, com medo; em "olham" (19,84) VIRAM a cabeça e as pupilas para a direita (para o mar: regra 131) ———
    _cena = '07 olham'; _foco = ['pedro', 'd3']; _alt = 0.35; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N);
    barcoEm(BX, BZ, t, 1);
    const al = [BX + 0.42, 1.45, BZ]; camAt(pos(al, 22, 6.2, 0.05), al, 36);
    const kl = ease(t, 19.55, 19.95);
    tripula({ pedro: { e: 'medo', look: lerp(0.1, 0.7, kl), cabeca: 6 * kl, ...BORDA }, d3: { e: 'medo', look: lerp(-0.2, 0.7, kl), cabeca: 6 * kl, ...BORDA } }, ['pedro', 'd3'], false);
    tempestade(t, BX, BZ, 1);
    _olhar = { k: 'pedro', lado: 1, a: 19.5, b: 20.0 };
  } else if (t < 22.22) {
    // ——— 08 · "e veem alguém andando em cima do mar": câmera FIXA e baixa, rente à água: JESUS ANDA sobre o mar da direita para a esquerda (para o barco), os PÉS na
    //      superfície e um anel na água a cada passo; as ondas longe dos pés ———
    _cena = '08 anda'; _foco = ['jesus']; _alt = 0.30; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const zj = BZ + 6.0, xj = tt => BX + 7.4 - 0.62 * (tt - 20.2), x = xj(t);
    const al = [BX + 6.78, 0.95, zj]; camAt(pos(al, 0, 7.0, 0.12), al, 36);
    P_('jesus', x, zj, { e: 'serenoN', look: -0.35, ...passo(t, 5.6) }, 0.01);
    passosNaAgua(t, 5.6, 0, tt => [xj(tt), zj], 20.2, 22.22);
    ondas(t, BX + 6.75, zj, 0.8, [[x, zj, 2.4], [BX + 6.75, zj, 2.6]]); vento(t, BX + 6.75, zj, 0.8);
    _pes = true; _sobreAgua = ['jesus']; _partida = { jesus: proj(x, 1.0, zj)[0] };
  } else if (t < 24.72) {
    // ——— 09 · "e entram em pânico: 'é um fantasma!',": d4 e d3 de perto, olhos de CHOQUE (o fantasma NÃO aparece: só o susto nos rostos); d4 fala "é um fantasma" ———
    _cena = '09 panico'; _foco = ['d4', 'd3']; _alt = 0.30; scene.fog.near = 40; scene.fog.far = 420; _medo = ['d4', 'd3']; _fantasma = true;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const al = [BX - 0.42, 1.45, BZ]; camAt(pos(al, -26, 6.4, 0.05), al, 36);
    tripula({ d4: { e: fala(t, 23.55, 24.69, 'falaChoque', 'choque'), look: 0.6, cabeca: 4, ...BORDA }, d3: { e: 'choque', look: 0.6, cabeca: 5, ...BORDA } }, ['d4', 'd3'], false);
    tempestade(t, BX, BZ, 1);
    if (t > 23.5) _falam.push('d4');
  } else if (t < 26.70) {
    // ——— 10 · "e começam a gritar de medo.": os três no barco, de frente; gritam de medo (olhos de choque, boca aberta: nunca sorriso nem braço erguido, regra 36) ———
    _cena = '10 gritam'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420; _medo = ['pedro', 'd3', 'd4']; _fantasma = true;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const al = [BX, 1.05, BZ]; camAt(pos(al, 2, 8.0, 1.1), al, 40);
    const gr = tt => fala(t, 25.24, 26.66, 'falaChoque', 'choque');
    tripula({ pedro: { e: gr(t), look: 0.6, cabeca: 4, ...BORDA }, d3: { e: gr(t), look: 0.6, cabeca: 4, ...BORDA }, d4: { e: gr(t), look: 0.6, cabeca: 4, ...BORDA } }, undefined, false);
    tempestade(t, BX, BZ, 1);
    if (t > 25.2) _falam.push('pedro', 'd3', 'd4');
  } else if (t < 29.08) {
    // ——— 11 · "jesus chega perto e manda, bem direto:": câmera FIXA: Jesus anda sobre a água para a esquerda, até perto da proa, PARA, e abre a palma esquerda para eles ———
    _cena = '11 chega'; _foco = ['jesus']; _alt = 0.28; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 1.2, BZ, t, 1);   /* [rev 1 · regra 68] o barco (fundo) fora da borda: nada de proa fatiada */
    const zj = BZ + 2.22, xj = tt => BX + 5.8 - 0.62 * clamp(tt - 26.70, 0, 1.75), x = xj(t), anda = t < 28.45;
    const al = [BX + 5.2, 1.0, zj]; camAt(pos(al, 0, 7.4, 0.4), al, 38);
    P_('jesus', x, zj, { e: 'serenoN', look: -0.4, ...(anda ? passo(t, 5.6) : {}), ...gestoP(SOLTO_O, FALA_JE, ease(t, 28.5, 28.95)) }, 0.01);
    passosNaAgua(t, 5.6, 0, tt => [xj(tt), zj], 26.70, 28.45);
    ondas(t, BX, BZ, 1, [[x, zj, 2.2], [BX + 5.1, zj, 2.4]]); vento(t, BX, BZ, 1); respingos(t, 1);
    _pes = true; _sobreAgua = ['jesus'];
  } else if (t < 31.70) {
    // ——— 12 · "'coragem, sou eu, não tenham medo',": Jesus de perto, sobre a água, CALMO; fala com a palma esquerda para cima, para eles ———
    _cena = '12 coragem'; _foco = ['jesus']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 1.2, BZ, t, 1);   /* [rev 1 · regra 68] o barco (fundo) fora da borda: nada de proa fatiada */
    const J12 = [BX + 4.715, BZ + 2.22]; closeA(J12, 29.08, 31.70, -16, -12, 3.3, 3.1, 1.3, 34, 0.0);
    P_('jesus', ...J12, { e: fC(29.09, 31.68), look: -0.4, ...FALA_JE }, 0.01); _falam.push('jesus');
    ondas(t, BX, BZ, 1, [[J12[0], J12[1], 2.6]]); vento(t, BX, BZ, 1);
    _sobreAgua = ['jesus'];
  } else if (t < 33.66) {
    // ——— 13 · "e o clima dá uma virada ali.": os três no barco; o medo VIRA alívio dentro do plano (choque → olhos abertos neutros → sorriso), sem passar por olhos fechados ———
    _cena = '13 virada'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const al = [BX, 1.1, BZ]; camMove(t, 31.70, 33.66, pos(al, 14, 8.0, 0.9), pos(al, 12, 7.7, 0.9), al, al, 40);
    const ex = (tt, s) => tt < 32.1 + s ? 'choque' : tt < 32.95 + s ? 'serenoN' : 'alegre';
    tripula({ pedro: { e: ex(t, 0), look: 0.6, cabeca: 4, ...BORDA }, d3: { e: ex(t, 0.05), look: 0.6, cabeca: 4, ...BORDA }, d4: { e: ex(t, 0.1), look: 0.6, cabeca: 4, ...BORDA } }, undefined, false);
    tempestade(t, BX, BZ, 1);
  } else if (t < 38.10) {
    // ——— 14 · "pedro, do jeito dele, solta: 'senhor, se é tu mesmo, manda eu ir aí',": Pedro de perto, debruçado para a frente, animado; fala com a palma direita para cima,
    //      para Jesus (à direita) ———
    _cena = '14 pedro'; _foco = ['pedro']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const Pp = noBarco('pedro'); closeA([Pp[0] + 0.1, Pp[1]], 33.66, 38.10, 10, 8, 3.7, 3.5, Pp[2] + 1.3, 34, 0.0);
    tripula({ pedro: { e: t < 35.6 ? 'alegre' : fA(35.65, 38.06), look: 0.6, cabeca: 4, lean: 4 * ease(t, 35.3, 35.8), ...gestoP(BORDA, FALA_JD, ease(t, 35.1, 35.6)) } }, ['pedro'], false);
    tempestade(t, BX, BZ, 1); if (t > 35.6) _falam.push('pedro');
  } else if (t < 39.72) {
    // ——— 15 · "e jesus: 'venha',": Jesus de perto (outro ângulo), sobre a água, sorri e CHAMA com a palma para cima balançando para si ———
    _cena = '15 venha'; _foco = ['jesus']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 1.2, BZ, t, 1);   /* [rev 1 · regra 68] o barco (fundo) fora da borda: nada de proa fatiada */
    const J12 = [BX + 4.715, BZ + 2.22]; closeA(J12, 38.10, 39.72, 14, 12, 3.7, 3.6, 1.3, 34, 0.0);
    const kv = ease(t, 38.3, 38.75);
    P_('jesus', ...J12, { e: t < 38.9 ? 'calmo' : fC(38.93, 39.68), look: -0.45, ...(kv < 1 ? reta(FALA_JE, VEM_J(38.75), kv) : VEM_J(t)) }, 0.01); _falam.push('jesus');
    ondas(t, BX, BZ, 1, [[J12[0], J12[1], 2.6]]); vento(t, BX, BZ, 1);
    _sobreAgua = ['jesus'];
  } else if (t < 43.50) {
    // ——— 16 · "e pedro sai do barco e tá literalmente andando na água.": câmera FIXA; Pedro PASSA por cima da borda (o pé sempre numa superfície: regra 17), desce na água
    //      e ANDA para a direita, para Jesus (≥ 1/3 da largura: regra 10), os pés na superfície e os anéis a cada passo; d3 olha ———
    _cena = '16 sai'; _foco = ['pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ - 1.6 * ease(t, 40.3, 41.4), t, 0.6);   /* [rev 1] com Pedro fora, o vento EMPURRA o barco para trás (a proa sai de trás da cabeça dele: regra 109) */
    const al = [BX + 1.62, 1.0, BZ + 0.9]; camAt(pos(al, 0, 7.3, -0.5), al, 38);   // [rev 1] começa ALTA (a borda cobre pouco de Pedro no barco) e DESCE enquanto ele sai (o barco fica abaixo da cabeça: regra 109) NO_BARCO.pedro = [0.85, 0.42];   // Pedro junto da borda do lado da câmera: a borda cobre menos dele   // [rev 1] mais perto: dentro do barco, a parte acima da borda ≥ 25%
    const ks = clamp((t - 39.85) / 0.65), x0 = BX + NO_BARCO.pedro[0], zw = BZ + 1.9;
    const xp = tt => tt < 40.5 ? lerp(x0, x0 + 0.3, clamp((tt - 39.85) / 0.65)) : x0 + 0.3 + 0.56 * Math.min(tt - 40.5, 1.8), x = xp(t), anda16 = t > 39.85 && t < 42.3;   // anda até 42,7 e PARA, equilibrando (olha para Jesus)
    const z = lerp(BZ + 0.42, zw, ks), y = t < 40.5 ? lerp(deckY(NO_BARCO.pedro[0]), 0.01, ks) + 0.55 * Math.sin(Math.PI * ks) : 0.01;
    P_('pedro', x, z, { e: t < 40.6 ? 'serenoN' : 'alegre', look: 0.6, ...(anda16 ? passo(t, 5.4) : {}), ...(t > 39.85 ? reta(SOLTO_O, EQUILIBRA, ease(t, 40.0, 40.4)) : {}) }, y);
    tripula({ d3: { e: 'choque', look: 0.6, cabeca: 4, ...BORDA }, d4: { e: 'choque', look: 0.6, cabeca: 4, ...BORDA } }, ['d3', 'd4']);
    passosNaAgua(t, 5.4, 0, tt => [xp(tt), zw], 40.5, 42.3); if (t > 40.4) anel(x0 + 0.3, zw, t, 40.45, 0.6, 0.8);
    ondas(t, BX, BZ, 0.8, [[x, zw, 2.4], [BX + 2.6, zw, 2.6]]); vento(t, BX, BZ, 0.8);
    _pes = true; _sobreAgua = t > 40.5 ? ['pedro'] : []; if (t > 39.85 && t <= 40.5) _passa = ["pedro"];   /* [rev 1] até 0,4 s depois de pisar na água: ele ainda está saindo de junto do barco (que deriva para trás) */ if (t > 40.6) _partida = { pedro: proj(x, 1.0, zw)[0] };
  } else if (t < 45.40) {
    // ——— 17 · "só que ele repara no vento forte,": Pedro sobre a água (outro ângulo, mais perto); o vento AUMENTA; em "repara" ele VIRA a cabeça para o vento (à esquerda)
    //      e o sorriso vira medo ———
    _cena = '17 repara'; _foco = ['pedro']; _alt = 0.35; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 0.9, BZ - 0.8, t, 1);   /* [rev 2] o barco já ficou um pouco para trás: Pedro claramente FORA dele, sobre a água */
    const zw = BZ + 1.9, xp = tt => BX + 2.85 + 0.52 * clamp(tt - 43.5, 0, 1.8), x = xp(t), anda = t < 45.3;
    const al = [BX + 3.32, 1.0, zw]; camAt(pos(al, 24, 6.4, -0.95), al, 36);
    const kl = ease(t, 43.85, 44.3);
    P_('pedro', x, zw, { e: t < 44.45 ? 'alegre' : 'medo', look: lerp(0.5, -0.7, kl), cabeca: -6 * kl, ...EQUILIBRA, ...(anda ? passo(t, 5.4) : {}) }, 0.01);
    passosNaAgua(t, 5.4, 0, tt => [xp(tt), zw], 43.5, 45.3);
    ondas(t, BX, BZ, 1, [[x, zw, 2.0]]); vento(t, x, zw, 1.0);   /* [rev 1 · regra 13] sem respingos na proa ao fundo (liam como rebites/olhos) */
    _sobreAgua = ['pedro']; _olhar = { k: 'pedro', lado: -1, a: 43.8, b: 44.35 };
  } else if (t < 46.92) {
    // ——— 18 · "trava, começa a afundar": Pedro PARA, com os braços abertos de equilíbrio; em "afundar" a água sobe até a CINTURA (0,7 s animados: regra 2), os olhos sempre
    //      fora da água (regra 18); o anel grande em volta ———
    _cena = '18 afunda'; _foco = ['pedro']; _alt = 0.30; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 0.9, BZ, t, 1);   /* o barco DERIVA com o vento (18–21): sai de trás das cabeças, regra 109 */
    const PW = [BX + 3.79, BZ + 1.9]; const al = [PW[0], 0.85, PW[1]]; camAt(pos(al, -12, 5.2, 0.25), al, 38);
    const kf = ease(t, 46.2, 46.85), y = 0.01 - 0.61 * kf;
    P_('pedro', ...PW, { e: t < 46.3 ? 'medo' : 'choque', look: lerp(-0.6, 0.3, ease(t, 45.5, 45.9)), cabeca: lerp(-6, 0, ease(t, 45.5, 45.9)), ...EQUILIBRA }, y);
    anel(PW[0], PW[1] + 0.05, t, 46.25, 0.9, 0.85); anel(PW[0], PW[1] + 0.05, t, 46.55, 0.7, 0.7);
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.0]]); vento(t, PW[0], PW[1], 1.0, true); if (kf > 0.25) espuma(PW[0], PW[1], t, 0.34 * Math.min(1, (kf - 0.25) / 0.4));
    _afunda = { k: 'pedro', a: 46.2, b: 46.85, y };
  } else if (t < 49.34) {
    // ——— 19 · "e grita: 'senhor, salva-me!',": Pedro de perto, com a água na cintura; grita com os olhos de choque e a boca aberta (nunca sorriso: regra 36) e ESTENDE a mão
    //      direita para Jesus (à direita), o cotovelo abaixo do ombro (regra 3) ———
    _cena = '19 salva'; _foco = ['pedro']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 0.9, BZ, t, 1);   /* o barco DERIVA com o vento (18–21): sai de trás das cabeças, regra 109 */
    const PW = [BX + 3.79, BZ + 1.9], y = -0.60;
    closeA([PW[0] - 0.01, PW[1]], 46.92, 49.34, -22, -19, 3.8, 3.6, 0.62, 36, 0.0);
    const ke = ease(t, 47.25, 47.7);
    P_('pedro', ...PW, { e: fala(t, 47.12, 49.32, 'falaChoque', 'choque'), look: 0.6, cabeca: 3, ...reta(EQUILIBRA, ESTENDE, ke) }, y); _falam.push('pedro');
    anel(PW[0], PW[1] + 0.05, t, 46.55, 0.6, 0.6); anel(PW[0], PW[1] + 0.05, t, 47.4, 0.6, 0.5); anel(PW[0], PW[1] + 0.05, t, 48.3, 0.6, 0.5); espuma(PW[0], PW[1], t);   // o anel e a espuma desde o 1º quadro (regra 13)
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.2]]); vento(t, PW[0], PW[1], 1.0, true);
    _afunda = { k: 'pedro', a: 0, b: 0, y };
  } else if (t < 51.40) {
    // ——— 20 · "e jesus puxa ele na hora:": os dois; Jesus (mais perto da câmera: regra do toque) se inclina e SEGURA PEDRO PELO PUNHO (a mão dele no punho, a de Pedro
    //      fechada logo depois: nada de mãos dadas) e o PUXA: Pedro sobe da água (≥ 15% da altura: regra 63) ———
    _cena = '20 puxa'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 3.5, BZ, t, 1);   /* [rev 1] o barco já derivou para FORA do quadro (nada de proa fatiada na borda: regra 68) */
    const PW = [BX + 3.79, BZ + 1.9], JW = [BX + 4.66, BZ + 2.25];
    const al = [PW[0] + 0.48, 0.8, PW[1] + 0.2], al2 = [PW[0] + 0.56, 0.8, PW[1] + 0.2]; camMove(t, 49.9, 50.7, pos(al, -4, 5.4, 1.1), pos(al2, -4, 5.4, 1.1), al, al2, 38);   // acompanha o passo para trás   // [rev 1 · regras 7/64] mais perto: a parte VISÍVEL de Pedro (fora d'água) ≥ 25% desde o 1º quadro
    // [rev 2 · regras 154/197/107] Jesus FECHA a mão por cima do antebraço de Pedro, no terço perto do COTOVELO (o punho(): 12% do cotovelo à mão); o antebraço de Pedro
    //   fica PENDENTE (a mão dele bem abaixo da de Jesus: ≥ 6% entre os contornos, nunca mãos dadas); na palavra "puxa" (49,88) Jesus recua e Pedro SOBE (≥ 15%: _levanta);
    //   com Pedro já de pé (50,88) Jesus ABRE a mão (fica onde estava) e o braço de Pedro desce para o lado DELE; depois a mão de Jesus desce para o lado de Jesus
    const ku = ease(t, 49.88, 50.6), y = -0.60 + 0.61 * ku, ke = ease(t, 49.95, 50.3), kr = ease(t, 50.3, 50.5), kl = ease(t, 50.88, 51.04), kj = ease(t, 51.0, 51.2);
    //   o braço: o cotovelo ERGUIDO para Jesus com o antebraço para cima (a mão de Pedro no alto, longe da de Jesus) enquanto afundado; subindo, o cotovelo desce até a
    //   altura do peito (v ≥ 470: nunca braço em T) e só então o antebraço CAI, um pouco para fora (nunca mão no quadril: Q/R7); no fim o braço solto, ao lado do corpo
    const PEND = (a, b = 0.15) => ({ ...ikBaixo(-1, 150, 522), armR: a, bendR: b - a }), FIM = { ...EQUILIBRA_B, armR: 0.25, bendR: 0 };
    const kd = ease(t, 49.34, 49.47), PB = kl > 0 ? angMix(PEND(1.3), FIM, kl) : angMix(kd < 1 ? angMix(ESTENDE, PEND(1.41), kd) : PEND(1.41), PEND(1.3), ku);   // o antebraço CAI logo no início (antes da mão de Jesus chegar) e fica pendente
    PW[0] += 0.1 * ku;   // puxado PARA Jesus enquanto sobe
    P_('pedro', ...PW, { e: t < 50.7 ? 'choque' : 'perplexo', look: 0.6, cabeca: 3, ...PB }, y);
    JW[0] += 0.13 * ku;   // o PASSO para trás
    const lean = -14 * (1 - ku) + 2 * ku * (1 - kj);
    poe('jesus', JW[0], JW[1], 0.01); _pose.jesus = { lean };
    const b0 = bracoPos(PEND(1.3), 1), W0 = kl > 0 ? poseCartao('pedro', b0.cot[0] + PEGA_F * (b0.mao[0] - b0.cot[0]), b0.cot[1] + PEGA_F * (b0.mao[1] - b0.cot[1])) : punho('pedro');   // ao soltar, o ponto onde o cotovelo ESTAVA
    const alvo = maoNoMundo('jesus', -1, W0, 1, lean), ka = 1, PEGA = { ...SOLTO_O, ...alvo };
    const [gu, gv] = bracoPos(PEGA, -1).mao, [su, sv] = bracoPos(SOLTO_O, -1).mao, SOLTA = { ...SOLTO_O, ...ikRamo(-1, lerp(gu, su, kj), lerp(gv, sv, kj), 1) };
    P_('jesus', ...JW, { e: 'serenoN', look: -0.55, queixo: 0.15, lean, ...(kj > 0 ? SOLTA : PEGA) }, 0.01);   // "na hora": desde o 1º quadro a mão FECHADA de Jesus já segura o braço de Pedro junto do cotovelo
    _pegaPunho = { quem: 'jesus', sd: -1, de: 'pedro', a: 49.34, b: 51.25 };
    if (kj < 1) _toques = [['jesus', 'pedro']];   // o toque da pegada (a aproximação e a soltura são auditadas por contorno: PUNHO, ≤ 5 quadros encostados)
    if (ka >= 1 && kl <= 0) _segPunho = { quem: 'jesus', sd: -1, de: 'pedro', W: W0 };
    anel(PW[0], PW[1] + 0.05, t, 49.0, 0.6, 0.6); anel(PW[0], PW[1] + 0.05, t, 49.95, 0.8, 0.7); if (y < -0.12) espuma(PW[0], PW[1], t, 0.34 * Math.min(1, -y / 0.3));
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.4], [JW[0], JW[1], 2.0]]); vento(t, PW[0], PW[1], 1.0, true);
    _sobreAgua = ['jesus']; _afunda = { k: 'pedro', a: 0, b: 0, y }; _levanta = { k: 'pedro', a: 49.88, b: 50.6, min: 0.15 };
  } else if (t < 54.46) {
    // ——— 21 · "'homem de pouca fé… por que duvidou?'": os dois em pé sobre a água (outro ângulo, mais perto); Jesus fala CALMO (nunca bravo), mostra a palma esquerda
    //      para cima, para ele; Pedro baixa o rosto ———
    _cena = '21 pouca fe'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 3.5, BZ, t, 1);   /* o barco DERIVA com o vento (18–21): sai de trás das cabeças, regra 109 */
    const PW = [BX + 3.89, BZ + 1.9], JW = [BX + 4.72, BZ + 2.15];   // perto de onde o 20 terminou, lado a lado (as cabeças não se cobrem)
    const al = [PW[0] + 0.42, 1.0, PW[1] + 0.15]; camMove(t, 51.40, 54.46, pos(al, -22, 8.6, -0.1), pos(al, -24, 8.4, -0.1), al, al, 36);   // [rev 1 · regra 78] MAIS LONGE que o 20 (o tamanho muda ≥ 15%)
    P_('pedro', ...PW, { e: t < 52.4 ? 'perplexo' : 'sad', look: 0.4, cabeca: 7 * ease(t, 51.5, 51.9), ergue: 0.1, ...EQUILIBRA_B }, 0.01);   // [rev 1] OUVE: olha para Jesus com a cabeça inclinada (regra do ouvir), os braços baixos
    P_('jesus', ...JW, { e: fC(51.41, 54.41), look: -0.55, queixo: 0.15, ...gestoP(SOLTO_O, FALA_JE, ease(t, 51.6, 52.0) - ease(t, 53.9, 54.3)) }, 0.01); _falam.push('jesus');
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.4], [JW[0], JW[1], 2.2]]); vento(t, PW[0], PW[1], 1.0, true);
    _sobreAgua = ['jesus', 'pedro']; _ouve = { ks: ['pedro'], desde: 51.9, alvo: 'jesus' };
  } else if (t < 56.24) {
    // ——— 22 · "quando os dois sobem no barco,": câmera FIXA; os dois andam para a esquerda e SOBEM no barco por cima da borda (o pé sempre numa superfície) ———
    _cena = '22 sobem'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    NO_BARCO.d4 = [-1.6, -0.05]; NO_BARCO.d3 = [-0.8, 0.02]; NO_BARCO.pedro = [0.4, 0.05]; NO_BARCO.jesus = [1.2, 0.0];
    const al = [BX + 1.95, 1.0, BZ + 0.6], al2 = [BX + 1.3, 1.0, BZ + 0.6]; { const k1 = ease(t, 54.8, 55.8), k2 = ease(t, 55.35, 56.0), A = al.map((v, i) => lerp(v, al2[i], k1)); camAt(pos(A, 4, lerp(7.6, 7.3, k2), lerp(-0.7, 0.6, k2)), A, 38); }   // a câmera acompanha (k1) e só SOBE quando eles já estão no barco (k2)   // [rev 1] acompanha os dois até o barco e SOBE no fim (a borda cobre menos deles)
    const sobe = (k, tA, x0, z0) => { const [dx, dz] = NO_BARCO[k], q = ease(t, tA, tA + 0.9), xw = lerp(x0, BX + dx, q), zw = lerp(z0, BZ + dz, q);
      const yw = q <= 0 ? 0.01 : lerp(0.01, deckY(dx, dz), q) + 0.6 * Math.sin(Math.PI * q); return [xw, zw, yw, q > 0 && q < 1]; };
    const [xp, zp, yp, ap] = sobe('pedro', 54.75, BX + 1.45, BZ + 1.9), [xj, zj, yj, aj] = sobe('jesus', 55.3, BX + 2.15, BZ + 2.22);
    const andaP = !!(t < 54.75), andaJ = !!(t < 55.3 && t > 54.75);
    const pre = (k, x0, z0, tA, x1) => t < tA ? [lerp(x1, x0, clamp((t - (tA - 0.55)) / 0.55)), z0] : null;
    const pP = pre('pedro', BX + 1.45, BZ + 1.9, 54.75, BX + 1.75), pJ = pre('jesus', BX + 2.15, BZ + 2.22, 55.3, BX + 2.5);
    P_('pedro', ...(pP || [xp, zp]), { e: 'sad', look: -0.3, ...(andaP ? passo(t, 5.6) : {}) }, pP ? 0.01 : yp);
    P_('jesus', ...(pJ || [xj, zj]), { e: 'serenoN', look: -0.3, ...(andaJ ? passo(t, 5.6, 1.2) : {}) }, pJ ? 0.01 : yj);
    tripula({ d3: { e: 'perplexo', look: 0.5, ...BORDA }, d4: { e: 'perplexo', look: 0.5, ...BORDA } }, ['d3', 'd4']);
    ondas(t, BX, BZ, 1, [[BX + 2.0, BZ + 2.05, 2.4]]); vento(t, BX, BZ, 1); respingos(t, 1);
    _sobreAgua = [...(pP ? ['pedro'] : []), ...(pJ ? ['jesus'] : [])]; _passa = [...(ap ? ['pedro'] : []), ...(aj ? ['jesus'] : [])];
  } else if (t < 58.48) {
    // ——— 23 · "o vento simplesmente para,": baixo, rente à água: a ONDA grande da frente BAIXA (≥ 15% da altura: regra 29), os traços do vento somem, o barco para de
    //      balançar; Jesus e Pedro no barco ———
    _cena = '23 para'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N);
    const kp = ease(t, 56.5, 57.7), mar = 1 - kp; barcoEm(BX, BZ, t, mar);
    NO_BARCO.d4 = [-1.2, -0.05]; NO_BARCO.d3 = [-0.4, 0.02]; NO_BARCO.pedro = [0.4, 0.05]; NO_BARCO.jesus = [1.2, 0.0];
    const al = [BX + 0.85, 1.1, BZ]; camAt(pos(al, 10, 6.0, 0.2), al, 40);   // [rev 1 · regra 78] mais perto que o fim do 22
    { const kw = 1 - ease(t, 57.1, 57.95), xf = BX + 0.85, zf = BZ + 3.0, hf = 0.05 + 0.72 * kw; ONDA_F.visible = true; ONDA_F.position.set(xf, -0.02, zf); ONDA_F.scale.set(1.0, hf, 0.4); ONDA_F.updateMatrixWorld(true);
      _transf = { nome: 'a onda grande', objs: [ONDA_F], P0: V3(xf, 0.77, zf), P: V3(xf, hf, zf), naPalavra: t < 57.1, fim: t > 57.95 }; }
    tripula({ jesus: { e: 'serenoN', look: -0.2, ...BORDA }, pedro: { e: t < 57.2 ? 'sad' : 'perplexo', look: 0.4, ...BORDA }, d3: { e: 'perplexo', look: 0.5, ...BORDA }, d4: { e: 'perplexo', look: 0.5, ...BORDA } }, ['jesus', 'pedro', 'd3', 'd4']);
    ondas(t, BX, BZ, 1 - kp); vento(t, BX, BZ, 1 - kp); respingos(t, 1 - kp);
    _ventoPara = { kp };
  } else if (t < 61.46) {
    // ——— 24 · "e todo mundo ali fica em silêncio por um segundo": o lago CALMO, as estrelas aparecem; os quatro no barco, quietos (ninguém fala), espantados ———
    _cena = '24 silencio'; _foco = ['jesus', 'pedro', 'd3', 'd4']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.2, -0.05]; NO_BARCO.d3 = [-0.4, 0.02]; NO_BARCO.pedro = [0.4, 0.05]; NO_BARCO.jesus = [1.2, 0.0];
    const al = [BX + 0.0, 1.05, BZ]; camMove(t, 58.48, 61.46, pos(al, -3, 9.0, 2.3), pos(al, -3, 8.8, 2.3), al, al, 38);
    tripula({ jesus: { e: 'serenoN', look: -0.3, ...BORDA }, pedro: { e: 'perplexo', look: 0.5, ...BORDA }, d3: { e: 'perplexo', look: 0.6, ...BORDA }, d4: { e: 'perplexo', look: 0.6, ...BORDA } }, undefined, false);
    estrelasEm(t, 58.7, 0.15, [[-0.72, 0.86], [0.66, 0.8], [-0.4, 0.9], [0.78, 0.62], [0.15, 0.93]], 5);
    _grupo = { nome: 'todo mundo', ks: ['jesus', 'pedro', 'd3', 'd4'], n: 4 };
  } else if (t < 62.95) {
    // ——— 25 · "e acaba dizendo,": câmera ALTA (≥ 35°) e em 3/4: Pedro e d3 se AJOELHAM (0,45 s animados) no convés, as SOLAS atrás (regras 1/53/57/196),
    //      as mãos se juntam baixas; olham para Jesus (à direita, fora do quadro) ———
    _cena = '25 ajoelham'; _foco = ['pedro', 'd3']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.4, -0.05]; NO_BARCO.d3 = [-0.45, -0.3]; NO_BARCO.pedro = [0.53, 0.36]; NO_BARCO.jesus = [1.6, 0.0];
    const al = [BX + 0.03, 0.6, BZ]; camAt(pos(al, 20, 4.2, 3.1), al, 40);
    const ka = ease(t, 61.75, 62.2), aj = (e, lk) => ({ e, look: lk, ergue: 0.3 * ka, ...ajo(ka, 'e'), ...oraK(ka) });
    tripula({ pedro: aj(t < 62.5 ? 'perplexo' : 'choque', 0.5), d3: aj(t < 62.5 ? 'perplexo' : 'choque', 0.6) }, ['pedro', 'd3'], false);
    _ajoelha = { ks: ['pedro', 'd3'], a: 61.75, b: 62.2 }; _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3'], n: 2 };
  } else if (t < 64.40) {
    // ——— 25b · "meio em choque:": o outro lado do convés, ainda de cima e em 3/4: d4 também se AJOELHA ao lado de d3 (já de joelhos); os dois olham para Jesus ———
    _cena = '25b ajoelha'; _foco = ['d3', 'd4']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.38, -0.3]; NO_BARCO.d3 = [-0.45, -0.3]; NO_BARCO.pedro = [0.5, 0.36]; NO_BARCO.jesus = [1.6, 0.0];
    const al = [BX - 0.97, 0.6, BZ - 0.3]; camAt(pos(al, -20, 4.2, 3.1), al, 40);
    const ka = ease(t, 63.1, 63.55);
    tripula({ d3: { e: 'choque', look: 0.6, ergue: 0.3, ...ajo(1, 'e'), ...oraK(1) }, d4: { e: t < 63.0 ? 'perplexo' : 'choque', look: 0.6, ergue: 0.3 * ka, ...ajo(ka, 'e'), ...oraK(ka) } }, ['d3', 'd4'], false);
    _ajoelha = { ks: ['d3', 'd4'], a: 63.1, b: 63.55 }; _grupo = { nome: 'os discípulos', ks: ['d3', 'd4'], n: 2 };
  } else {
    // ——— 26 · "'verdadeiramente tu és o Filho de Deus.'": [rev 2 · regras 7/51/64] o momento-TÍTULO inteiro num plano só, de perto (nada de geral): câmera ALTA em
    //      3/4, Jesus em pé (≥ 40% desde "verdadeiramente"), SERENO e de boca fechada (quem fala são eles), olha para Pedro, de joelhos a seus pés (solas atrás);
    //      d3 e d4 (de joelhos desde o 25/25b) ficam fora do quadro, à esquerda ———
    _cena = '26 filho'; _foco = ['jesus']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.3, 0.3]; NO_BARCO.d3 = [-0.5, -0.3]; NO_BARCO.pedro = [0.35, 0.3]; NO_BARCO.jesus = [1.2, -0.15];
    const al = [BX + 0.8, 1.0, BZ + 0.05]; camMove(t, 64.40, DUR, pos(al, -20, 3.8, 2.78), pos(al, -20, 3.68, 2.7), al, al, 40);
    const K = { ...ajo(1, 'e'), ...oraK(1) };
    tripula({ jesus: { e: 'serenoN', look: -0.5, queixo: 0.15 }, pedro: { e: 'choque', look: 0.6, ergue: 0.3, ...K } }, ['jesus', 'pedro'], false);
    _ajoelha = { ks: ['pedro'], a: 0, b: 0 };
    estrelasEm(t, 58.7, 0.15, [[-0.72, 0.86], [0.66, 0.8], [-0.4, 0.9], [0.78, 0.62], [0.15, 0.93]], 5);
  }
