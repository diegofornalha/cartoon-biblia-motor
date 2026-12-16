  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const meio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (t < 2.50) {
    // ——— 01 · "o Senhor tá ali vendo geral com sede": a praça vista do ALTO (o olhar de cima, sem figura: Deus só como luz e aqui nem isso), a câmera desce devagar;
    //      três pessoas com SEDE atravessam devagar o sol da praça: a mulher, o velho e o homem de verde, SUADOS, cabeça baixa, tristes ———
    _cena = '01 sede'; _foco = ['a1', 'velho', 'd3']; _alt = 0.25; _dirKey = 'fonte';
    FONTE.visible = false; BANCAS.visible = false;   // [revisão v108] a banca e a fonte ficavam FATIADAS nas bordas do plano do alto: fora deste plano (outro trecho da praça)
    amb('praca');
    const dx = 0.85 * t, al = [AX - 1.15 + dx, 0.85, 0.6];
    camMove(t, 0, 2.50, pos(al, 0, 7.6, 3.7), pos(al, 0, 6.9, 3.0), al, al, 38);
    P_('a1', AX - 2.1 + dx, 0.4, { e: 'sad', look: 0.3, queixo: 0.3, suorTesta: 1, ...passo(t, 5.6) });
    P_('velho', AX - 1.15 + dx, 1.0, { e: 'sad', look: 0.3, queixo: 0.35, suorTesta: 1, ...passo(t, 5.6, 1.1) });
    P_('d3', AX - 0.2 + dx, 0.4, { e: 'sad', look: 0.3, queixo: 0.3, suorTesta: 1, ...passo(t, 5.6, 2.3) });
    _grupo = { nome: 'geral com sede', ks: ['a1', 'velho', 'd3'], n: 3 };
  } else if (t < 4.70) {
    // ——— 02 · "e correndo atrás de coisa que não resolve,": câmera FIXA; o HOMEM CORRE da esquerda para a direita (≥ 1/3 da largura: regras 10/38), suado, até a banca
    //      dos VASOS enfeitados; o MERCADOR espera ao lado do balcão ———
    _cena = '02 corre'; _foco = ['homem']; _alt = 0.25; _dirKey = 'fonte';
    amb('praca');
    const al = [MC.x - 2.35, 0.95, -1.1]; camAt(pos(al, 0, 8.4, 0.35), al, 38);
    const q = clamp((t - 2.50) / 1.6), xh = lerp(MC.x - 3.5, HM[0], q), corr = q < 1;
    P_('homem', xh, HM[1], { e: 'sad', look: 0.6, suorTesta: 1, ...(corr ? { ...passo(t, 9.5), lean: 9 * (1 - ease(t, 3.9, 4.15)) } : {}), ...reta(SOLTO_O, ALCANCA, ease(t, 2.6, 2.95) * (1 - ease(t, 4.2, 4.6))) });
    P_('merc', ...MM, { e: 'serenoN', look: -0.5 });
    _partida = { homem: proj(xh, 1.0, HM[1])[0] };
  } else if (t < 8.60) {
    // ——— 03 · "gastando energia e dinheiro como se isso fosse dar conta do vazio.": o homem (ofegante, suado) estende a PALMA com as MOEDAS; em "dinheiro" (5,76)
    //      as moedas CAEM na concha do mercador (dar: origem e destino à vista, regra 32); em "vazio" (7,56) ele abre as DUAS mãos vazias e olha para elas, triste ———
    _cena = '03 gasta'; _foco = ['homem', 'merc']; _alt = 0.30;
    amb('praca');
    const al = [(HM[0] + MM[0]) / 2, 1.0, -1.15]; camMove(t, 4.70, 8.60, pos(al, -4, 6.1, 0.3), pos(al, -2, 5.8, 0.3), al, al, 38);
    const kd = ease(t, 4.85, 5.30), kr = ease(t, 6.25, 6.7), kv = lin(t, 7.25, 0.45), solta = t >= 5.70;
    const armsH = kv > 0 ? abreConcha(kv) : reta(SOLTO_O, MOEDAS_D, kr > 0 ? 1 - kr : kd);
    P_('homem', ...HM, { e: 'sad', look: t < 7.3 ? 0.5 : 0, queixo: 0.35 * ease(t, 7.3, 7.7), suorTesta: 1, ...armsH, ...(!solta && kd > 0.5 ? { moedas: 'd', moedasK: 1, segura: true } : {}) });
    const km = ease(t, 5.05, 5.5), kb = ease(t, 6.5, 6.95);
    const CM = { ...SOLTO_O, ...ikBaixo(-1, 130, 548), concha: 'e' }, armsM = { ...reta(SOLTO_O, CM, km * (1 - kb)), ...(km * (1 - kb) > 0.5 ? { concha: 'e' } : {}) };
    P_('merc', ...MM, { e: 'serenoN', look: -0.5, ...armsM, ...(t >= 6.2 ? { moedas: 'e', segura: true } : {}) });
    if (t >= 5.70 && t < 6.0 + 0.3) { moedasCaem(t, 'homem', 1, 'merc', -1, 5.70, 6.0); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('merc', -1), 0.06).add(V3(0, 0.03, 0)), palavra: 6.0, desde: 5.70, dono: null, recebe: 'merc' }; }
  } else if (t < 10.12) {
    // ——— 04 · "aí ele chega e manda:": câmera FIXA; ISAÍAS (o manto azul de 073/085) chega andando pela praça e para; em "manda" (9,44) estende a mão direita com a
    //      palma PARA CIMA, para o povo (regras 58/75) ———
    _cena = '04 chega'; _foco = ['isaias']; _alt = 0.30;
    amb('praca');
    const al = [IS[0] - 0.3, 1.0, IS[1]]; camAt(pos(al, 6, 6.6, 0.3), al, 38);
    const q = clamp((t - 8.60) / 0.62), x = lerp(IS[0] - 0.75, IS[0], q);
    P_('isaias', x, IS[1], { e: t < 9.4 ? 'serenoN' : fA(9.44, 10.1), look: 0.4, ...(q < 1 ? passo(t, 6.5) : {}), ...vai(TU_B, ease(t, 9.3, 9.7)) });
    if (t > 9.44) _falam.push('isaias');
  } else if (t < 12.20) {
    // ——— 05 · "'vem, todo mundo que tá com sede,": Isaías de perto, alegre; a mão esquerda CHAMA (palma para cima, para si) quem está à esquerda ———
    _cena = '05 vem'; _foco = ['isaias']; _alt = 0.40;
    amb('praca');
    closeA([IS[0] + 0.05, IS[1]], 10.12, 12.20, -10, -8, 4.2, 4.05, 1.3);
    const kt = 1 - ease(t, 10.12, 10.45);
    P_('isaias', ...IS, { e: fA(10.14, 12.1), look: lerp(0.4, -0.45, ease(t, 10.2, 10.55)),   /* [revisão v108] o olhar do fim do 04 continua no corte e vira DENTRO do plano */ ...(kt > 0 ? vai(TU_B, kt) : vem(t, ease(t, 10.45, 10.85))) }); _falam.push('isaias');
  } else if (t < 14.70) {
    // ——— 06 · "vem pras águas; e quem não tem dinheiro também vem,": a FONTE (a água cai do bico na pia, câmera FIXA); a mulher e o homem de verde chegam andando até a
    //      fonte; em "não tem dinheiro" (13,25) o homem abre as mãos VAZIAS (não tem moeda), triste; em "também vem" (14,28) ergue o rosto e sorri ———
    _cena = '06 aguas'; _foco = ['a1', 'd3']; _alt = 0.30;
    amb('praca');
    const al = [FX - 1.6, 1.0, -1.1]; camAt(pos(al, 0, 7.0, 0.5), al, 40); _fonte = true;
    jatoAte(V3(BICO.x, PIA_H, BICO.z), t, true);
    const q = clamp((t - 12.20) / 0.95), anda = q < 1;
    const xa = lerp(FX - 2.6, FX - 2.0, q), xd = lerp(FX - 1.75, FX - 1.15, q);
    P_('a1', xa, -1.35, { e: 'serenoN', look: 0.5, ...(anda ? passo(t, 6.4) : {}) });
    const kv = lin(t, 13.2, 0.45), kz = ease(t, 14.3, 14.62);
    P_('d3', xd, -1.2, { e: t < 14.25 ? 'sad' : 'alegre', look: t < 13.2 ? 0.5 : 0, queixo: 0.3 * ease(t, 13.2, 13.5) * (1 - ease(t, 14.2, 14.55)), ergue: 0.25 * ease(t, 14.25, 14.6),
      ...(anda ? passo(t, 6.4, 1.4) : {}), ...(kz > 0 ? abreConcha(1 - kz) : kv > 0 ? abreConcha(kv) : {}) });
    _semDinheiro = { k: 'd3', a: 13.6, b: 14.25 };
    _inteiros = [['fio d\'água', [JATO_M]]];
  } else if (t < 16.16) {
    // ——— 07 · "compra e come'.": de perto, na FONTE: o homem de verde põe a mão em CONCHA no fio d'água (a água enche a palma e transborda: regra 98),
    //      leva a concha à BOCA e BEBE (a mão com a água por cima do rosto) ———
    _cena = '07 bebe'; _foco = ['d3']; _alt = 0.40;
    amb('praca');
    const al = [D3F[0] + 0.12, 1.15, D3F[1]]; camMove(t, 14.70, 16.16, pos(al, 10, 4.35, 0.15), pos(al, 9, 4.2, 0.15), al, al, 36);
    poe('d3', ...D3F);
    const kc = ease(t, 14.72, 15.02), kb = ease(t, 15.32, 15.55), kb2 = lin(t, 15.555, 2 / 30);   // [revisão v108] a espera abaixo do queixo e a entrada na boca em 2 quadros
    // a mão vai ao FIO d'água: o alvo é o ponto do jato na altura da mão, visto pelo raio da câmera (u, v do cartão)
    const S = V3(BICO.x, 0.9, BICO.z), [su, sv] = uvVis('d3', S), FIO = JATO_D(su, sv);   // [revisão v108] a palma fica EMBAIXO do bico (o fio cai vertical e termina na poça da concha)
    // [revisão v108] a CONCHA continua aberta, com a água, e vai à FRENTE DA BOCA (u 300, v 415) pelo caminho de ângulos; a cabeça desce até ela (queixo 0,35)
    const arms = kb > 0 ? { ...bocaCaminho2(FIO, BOCA_BEBE, kb, kb2), concha: 'd', ...(kb > 0.3 ? { bracoFrente: 'd' } : {}) } : { ...reta(SOLTO_O, FIO, kc), ...(kc > 0.5 ? { concha: 'd' } : {}) };
    P_('d3', ...D3F, { e: 'alegre', look: 0.45 * ease(t, 14.8, 15.1) * (1 - kb), ergue: 0.25 * (1 - ease(t, 14.75, 15.05)), queixo: 0.35 * kb2, ...arms });   // o olhar e o rosto erguido do fim do 06 continuam no corte
    const kk = t < 15.32 ? ease(t, 14.95, 15.15) : 1 - 0.5 * ease(t, 15.6, 16.0);
    if (kc > 0.95 && t < 15.34) jatoNaMao('d3', 1, t, kk); else jatoAte(V3(BICO.x, PIA_H, BICO.z), t, true);
    if (t >= 15.34) { const H = maoW('d3', 1); POCA_MAO.visible = true; POCA_MAO.position.copy(frente(H, 0.07).add(V3(0, 0.035, 0))); POCA_MAO.quaternion.copy(cam.quaternion); POCA_MAO.scale.set(kk, 0.38 * kk, 1); }
    _fonte = true; _beber = { k: 'd3', desde: 15.62 };
  } else if (t < 18.68) {
    // ——— 08 · "e ele ainda solta, tipo sem cerimônia:": Isaías à vontade, sorrindo, abre os DOIS braços (palmas para cima) e inclina a cabeça ———
    _cena = '08 solta'; _foco = ['isaias']; _alt = 0.40;
    amb('praca');
    closeA(IS, 16.16, 18.68, 8, 6, 3.6, 3.45, 1.25);
    P_('isaias', ...IS, { e: t < 16.7 ? 'alegre' : fA(16.72, 18.6), look: 0, cabeca: 5 * ease(t, 16.7, 17.1), ...abreS(ease(t, 16.7, 17.15)) }); _falam.push('isaias');
  } else if (t < 21.10) {
    // ——— 09 · "'sim, compra sem dinheiro e sem preço,": na banca do VENDEDOR (o leite, o vinho e os pães no balcão à direita dele): o homem estende a palma com as MOEDAS;
    //      em "sem dinheiro" (19,52) o vendedor RECUSA com a PALMA à frente do peito e sorri; em "sem preço" (20,24) balança a cabeça: não ———
    _cena = '09 sem preco'; _foco = ['homem', 'vend']; _alt = 0.30;
    amb('praca');
    const al = [(HV[0] + VV[0]) / 2 + 0.1, 1.0, -1.1]; camMove(t, 18.68, 21.10, pos(al, 4, 6.1, 0.3), pos(al, 3, 5.85, 0.3), al, al, 38);
    const kd = ease(t, 18.75, 19.2);
    P_('homem', ...HV, { e: t < 19.75 ? 'serenoN' : 'perplexo', look: 0.5, ...reta(SOLTO_O, MOEDAS_D, kd), ...(kd > 0.5 ? { moedas: 'd', moedasK: 1, segura: true } : {}) });
    const kn = ease(t, 19.45, 19.75) * (1 - ease(t, 20.65, 21.05)), ng = 7 * Math.sin((t - 20.24) * 9) * pulso(t, 20.24, 0.85);
    P_('vend', ...VV, { e: t < 19.5 ? 'serenoN' : 'alegre', look: -0.5, nega: ng, ...SOLTO_O, ...(kn > 0 ? { armL: gesto(NAO_E, kn).armL, bendL: gesto(NAO_E, kn).bendL, ...(kn > 0.5 ? { palmas: 'e', palmasK: 0.5 * sm((kn - 0.5) / 0.5) } : {}) } : {}), calice: 'd' });
    if (kn > 0.98) _nao = { k: 'vend', sd: -1 };
    _naoOk = 'vend'; _semPreco = { dono: 'homem', vend: 'vend', desde: 19.75, ate: 20.6 };
  } else if (t < 23.20) {
    // ——— 10 · "vinho e leite',": o vendedor de perto, ao lado do balcão: em "vinho" (21,16) ERGUE o cálice (o vinho ESCURO à vista, à altura do peito, para a frente:
    //      dignidade, ninguém bebe) e em "leite" (21,60) olha e mostra com o rosto a TIGELA DE LEITE (o branco à vista) no balcão ———
    _cena = '10 vinho leite'; _foco = ['vend']; _alt = 0.40;
    amb('praca');
    const al = [VV[0] + 0.3, 1.05, VV[1] - 0.2]; camMove(t, 21.10, 23.20, pos(al, 6, 4.75, 1.25), pos(al, 5, 4.6, 1.2), al, al, 38);
    const kc = ease(t, 21.05, 21.4);
    P_('vend', ...VV, { e: fA(21.16, 22.3), look: t < 21.55 ? -0.2 : lerp(-0.2, 0.7, ease(t, 21.55, 21.85)), cabeca: 4 * ease(t, 21.55, 21.85), ...reta(SOLTO_O, CALICE_A, kc), calice: 'd' }); _falam.push('vend');
    _olhar = { k: 'vend', lado: 1, a: 21.5, b: 21.9 };
    _inteiros = [['leite', [TIG_LEITE]]];
  } else if (t < 25.79) {
    // ——— 11 · "e fica aquele 'pera… como assim de graça?'": o homem de perto, a palma com as moedas ainda estendida: PERPLEXO (sobrancelhas erguidas), olha as moedas;
    //      em "graça" (24,80) ergue o rosto e SORRI ———
    _cena = '11 de graca'; _foco = ['homem']; _alt = 0.40;
    amb('praca');
    closeA(HV, 23.20, 25.79, 9, 7, 3.3, 3.15, 1.25);
    P_('homem', ...HV, { e: t < 24.8 ? 'perplexo' : 'alegre', look: t < 24.8 ? 0.35 : 0.1, queixo: 0.3 * ease(t, 23.3, 23.7) * (1 - ease(t, 24.7, 25.05)), ergue: 0.25 * ease(t, 24.8, 25.15), ...MOEDAS_D, moedas: 'd', moedasK: 1, segura: true });
  } else if (t < 27.60) {
    // ——— 12 · "do nada ele confronta:": Isaías de perto, sério de repente; em "confronta" (26,60) abre as duas mãos em PERGUNTA ("por quê?"), sobrancelhas erguidas ———
    _cena = '12 confronta'; _foco = ['isaias']; _alt = 0.40;
    amb('praca');
    closeA(IS, 25.79, 27.60, -6, -5, 3.0, 2.9, 1.3);
    const kq = lin(t, 26.55, 0.45);
    P_('isaias', ...IS, { e: t < 26.55 ? 'serenoN' : fala(t, 27.55, 27.6, 'falaConfuso', 'confuso'), look: 0, ...(kq > 0 ? abreConcha(kq) : {}) }); _falam.push('isaias');
  } else if (t < 30.90) {
    // ——— 13 · "'por que vocês tão gastando no que não é pão, e suando": diante dos VASOS enfeitados, outro comprador com o CESTO que comprou pendurado na mão: em "pão"
    //      (29,32) ele ERGUE o cesto ao lado do peito e olha dentro: VAZIO (a boca aberta, o fundo escuro, nada dentro) e fica TRISTE; em "suando" (29,92) o suor na testa ———
    _cena = '13 nao e pao'; _foco = ['d5']; _alt = 0.40;
    amb('praca');
    const P5 = [MC.x - 1.9, -1.0];
    closeA(P5, 27.60, 30.90, 12, 10, 4.3, 4.15, 1.2);   // [revisão v108] mais longe: o cesto erguido a ≥ 5% da borda
    const kt = ease(t, 29.2, 29.65);
    P_('d5', ...P5, { e: t < 29.3 ? 'serenoN' : 'sad', look: 0.55 * kt, cabeca: 5 * kt, queixo: 0.35 * kt, suorTesta: ease(t, 29.9, 30.3), ...reta(SOLTO_O, CESTO_SOBE, kt), segura: true });
    cestoVazio('d5', 0.12 * Math.sin(t * 3) * kt, L);
    _obj = ['cesto vazio', [CESTO_E.m]]; _objMin = 0.10; _cestoVazio = { k: 'd5' };
  } else if (t < 34.44) {
    // ——— 14 · "por coisa que não satisfaz?', tipo cortando a ilusão na hora.": o comprador mais perto, suado, BALANÇA a cabeça (não satisfaz), triste;
    //      em "cortando" (32,48) BAIXA o cesto vazio; em "ilusão" (33,15) ergue o rosto, olhos bem abertos: a ilusão cai ———
    _cena = '14 nao satisfaz'; _foco = ['d5']; _alt = 0.40;
    amb('praca');
    const P5 = [MC.x - 1.9, -1.0];
    closeA([P5[0] + 0.105, P5[1]], 30.90, 34.44, -8, -7, 3.45, 3.35, 1.25);   // [revisão v108] mais longe e 0,1 m à direita: o cesto a ≥ 5% das bordas, sem jump cut   // [revisão v108] mais longe (o 13 também): o cesto a ≥ 5% das bordas, sem jump cut
    const kb = ease(t, 32.45, 32.95), ng = 8 * Math.sin((t - 31.1) * 8) * pulso(t, 31.1, 1.1);
    P_('d5', ...P5, { e: t < 33.1 ? 'sad' : 'perplexo', look: t < 33.1 ? 0.55 * (1 - kb) : -0.45, cabeca: 5 * (1 - kb), nega: ng, queixo: 0.35 * (1 - ease(t, 33.0, 33.4)), ergue: 0.3 * ease(t, 33.1, 33.5), suorTesta: 1, ...reta(CESTO_BAIXO, CESTO_SOBE, 1 - kb), segura: true });   // [revisão v108] baixa o cesto até a CINTURA (o cotovelo junto do corpo), sem sair pela borda de baixo
    cestoVazio('d5', 0, L);
    _obj = ['cesto vazio', [CESTO_E.m]]; _objMin = 0.10; _cestoVazio = { k: 'd5' };
  } else if (t < 36.70) {
    // ——— 15 · "aí ele: 'me escuta direito;": Isaías de perto, calmo, a palma PARA CIMA para o povo ———
    _cena = '15 escuta'; _foco = ['isaias']; _alt = 0.40;
    amb('praca');
    closeA(IS, 34.44, 36.70, 7, 6, 3.3, 3.15, 1.3);
    P_('isaias', ...IS, { e: fala(t, 35.3, 36.6, 'falaN', 'serenoN'), look: -0.35,   /* [revisão v108] olhos abertos: falaN (o falaCalmo fechava os olhos) */ ...vai(FALA_J, ease(t, 34.9, 35.3)) }); _falam.push('isaias');
  } else if (t < 39.80) {
    // ——— 16 · "come o que é bom e tua alma vai se deleitar',": o homem de verde, junto da banca, com um PÃO na mão: em "come" (36,8) leva o pão à BOCA (mordida),
    //      em "bom" (37,32) mastiga com as bochechas cheias e sorri; em "alma" (38,08) um brilho quente cresce ATRÁS do peito (a cor dele não muda) ———
    _cena = '16 come'; _foco = ['d3']; _alt = 0.40;
    amb('praca');
    const P3 = [VC.x - 1.25, -1.05];
    closeA(P3, 36.70, 39.80, 8, 7, 3.2, 3.05, 1.25);
    const kb = ease(t, 36.55, 36.79), kb2 = lin(t, 36.795, 2 / 30), kd2 = lin(t, 37.3, 2 / 30), kd = ease(t, 37.37, 37.65);   // [revisão v108] entra e sai da boca em 2 quadros
    // [revisão v108] o pão vai à FRENTE DA BOCA (u 300; o pão em v 412) pelo caminho de ângulos, a cabeça desce até ele; depois da palavra aparece MORDIDO (a meia-lua; sem migalhas);
    //   sem as bochechas rosadas (liam como rubor)
    const ida = t < 37.3, k2 = ida ? kb2 : 1 - kd2, arms = bocaCaminho2(PAO_D, BOCA_PAO, ida ? kb : 1 - kd, k2), mord = t >= 36.96;
    P_('d3', ...P3, { e: t < 37.3 ? 'serenoN' : 'alegre', look: 0, queixo: 0.3 * k2, ...arms, paoMao: 'd', paoMordido: mord, ...(kb > 0.3 && kd < 0.7 ? { bracoFrente: 'd' } : {}) });
    _pose.d3.paoMordido = mord;
    /* [2ª revisão v108 · regras 107/12] SEM migalhas: caindo da boca pelo peito liam como cuspir pedras; a mordida em meia-lua basta */
    brilha('d3', ease(t, 38.05, 38.6));
    _come = { k: 'd3', palavra: 36.96 };
  } else if (t < 42.70) {
    // ——— 17 · "como quem tá oferecendo o que realmente sustenta.": o vendedor, ao lado do balcão, segura um PÃO grande com as duas mãos e o OFERECE (ergue um pouco,
    //      para quem olha), sorrindo ———
    _cena = '17 oferece'; _foco = ['vend']; _alt = 0.40;
    amb('praca');
    closeA([VV[0] + 0.06, VV[1]], 39.80, 42.70, -8, -7, 3.2, 3.05, 1.25);   // [revisão v108] o pão a ≥ 5% da borda direita
    P_('vend', ...VV, { e: 'alegre', look: -0.2, ...reta(OFERECE, OFERECE_A, ease(t, 41.5, 41.9)), concha: 'd', segura: true });
    paoOferta('vend', L);   // [revisão v108] o pão a 65%, longe do queixo e da borda, a palma à vista embaixo dele
    _objRosto = { k: 'vend', O: PAO.m };
    _obj = ['pão', [PAO.m]]; _objMin = 0.10;
  } else if (t < 44.30) {
    // ——— 18 · "e fecha no íntimo:": Isaías mais perto, a voz baixa: a mão esquerda DEITADA no peito, a cabeça um pouco baixa ———
    _cena = '18 intimo'; _foco = ['isaias']; _alt = 0.40;
    amb('praca');
    closeA(IS, 42.70, 44.30, -4, -3, 2.75, 2.65, 1.35);
    const kp = ease(t, 42.8, 43.25) * (1 - ease(t, 43.85, 44.25));
    P_('isaias', ...IS, { e: 'serenoN', look: 0, queixo: 0.2 * kp, ...peitoS(kp) });
    if (t < 43.85) _maoPeito = { k: 'isaias', desde: 43.3 };
  } else if (t < 46.80) {
    // ——— 19 · "'inclina o ouvido e vem a mim;": o povo à esquerda e Isaías à direita: em "inclina o ouvido" (44,27) eles INCLINAM a cabeça e erguem o rosto PARA ELE;
    //      em "vem a mim" (45,60) Isaías chama com a palma para cima ———
    // [revisão v108] o plano geral não lia: agora um CLOSE de a1 (3/4 do outro lado e mais longe que o close do 20: não é jump cut); em "inclina o ouvido" ela INCLINA a cabeça
    //   17° para Isaías (fora do quadro, à direita) e ergue o rosto para ele; Isaías e d3 ficam fora do quadro (d3 não desenhado: não sobra fatia na borda)
    _cena = '19 ouvido'; _foco = ['a1']; _alt = 0.40;
    amb('praca');
    closeA(A1P, 44.30, 46.80, -14, -13, 3.9, 3.75, 1.3);
    const ko = ease(t, 44.35, 44.85);
    P_('a1', ...A1P, { e: 'serenoN', look: 0.55 * ko, cabeca: 17 * ko, ergue: 0.3 * ko });
    P_('isaias', ...IS, { e: fC(44.3, 46.7), look: -0.5 }); _falam.push('isaias');
    _olhar = { k: 'a1', lado: 1, a: 44.3, b: 44.85 }; _ouve = { ks: ['a1'], desde: 44.85, alvo: 'isaias' };
  } else if (t < 49.50) {
    // ——— 20 · "ouve, e tua alma vai viver,": a mulher de perto, o rosto erguido para Isaías (fora do quadro, à direita), escutando; em "alma" (47,60) um brilho quente
    //      cresce ATRÁS do peito dela (a cor do cartão nunca muda: regra 194); em "viver" (48,08) ela sorri ———
    _cena = '20 alma'; _foco = ['a1']; _alt = 0.40;
    amb('praca');
    const PA = A1P;
    closeA(PA, 46.80, 49.50, 9, 8, 3.0, 2.9, 1.3);
    P_('a1', ...PA, { e: t < 48.05 ? 'serenoN' : 'alegre', look: 0.55, cabeca: 17, ergue: 0.3 });
    brilha('a1', ease(t, 47.55, 48.1));
    _alma = { k: 'a1', desde: 48.1 };
  } else if (t < 52.70) {
    // ——— 21 · "porque vou fazer com vocês uma aliança eterna,": a praça aberta: Isaías e o povo; em "aliança" (50,48) a LUZ (Deus só como luz) desce de FORA do quadro,
    //      em GOTAS douradas até as mãos em concha de cada um e fica em CONTRALUZ atrás deles; todos erguem o rosto e recebem ———
    _cena = '21 alianca'; _foco = ['isaias', 'a1', 'd3']; _alt = 0.25;
    amb('praca');
    const al = [IS[0] - 1.05, 1.05, IS[1] - 0.2]; camMove(t, 49.50, 52.70, pos(al, 0, 7.9, 1.3), pos(al, 0, 7.6, 1.25), al, al, 40);   /* [2ª revisão v108 · regra 109] a câmera 0,4 m mais ALTA (2,35 m): as cabeças ficam contra o chão da praça, abaixo do pé das TORRES da muralha (a quina terminava no topo da cabeça de d3) */
    const kl = ease(t, 51.9, 52.4), kc = lin(t, 49.9, 0.45), kcDe = k => k === 'a1' ? lin(t, 50.2, 0.45) : kc;   // a1 abre DEPOIS de d3: as mãos vizinhas nunca no ponto mais aberto juntas (regra 121)
    for (const [k, x, z] of POVO21) P_(k, x, z, { e: k === 'a1' || t >= 50.76 ? 'alegre' : 'serenoN', look: 0.4, cabeca: k === 'a1' ? 17 : 0, ergue: k === 'a1' ? 0.3 : 0.3 * ease(t, 50.5, 50.9), ...(kcDe(k) > 0 ? abreConcha(kcDe(k)) : {}) });
    P_('isaias', ...IS, { e: t < 50.6 ? fC(49.6, 50.5) : 'alegre', look: -0.45, ergue: 0.25 * ease(t, 50.5, 50.9) });
    if (t < 50.6) _falam.push('isaias');
    // a LUZ (Deus só como luz) DESCE de fora do quadro em gotas douradas até as mãos em concha de cada um (a concha pronta ≥ 0,3 s antes: regras 32/97), e fica ATRÁS deles
    // [revisão v108] a chuva de TRAÇOS desce pelo VÃO entre as cabeças de d3 e a1 e se abre para as duas conchas de DENTRO (a direita de d3, a esquerda de a1):
    //   longe da cabeça de Isaías e da borda; a contraluz só cresce DEPOIS que a luz chega (sobre ela os traços brancos sumiam)
    { const va = poseCartao('a1', 300, 300), vd = poseCartao('d3', 300, 300), vao = va.clone().lerp(vd, 0.5);
      chuvaTraco(t, 'a1', 51.9, -1, 0.9, 4.4, 0, 32, vao); chuvaTraco(t, 'd3', 51.98, 1, 0.9, 4.4, 0, 32, vao);   /* [2ª revisão v108] mais alta (entra SEMPRE de fora do quadro com a câmera mais alta) e mais densa */ }   // [revisão v108] TRAÇOS de luz em chuva (os discos dourados liam como moedas)
    brilhaLonge('a1', 1);   // [revisão v108] o brilho da alma (do 20) continua no corte   // off 0,35: a queda mais vertical (com a1 mais perto de Isaías, a 0,62 a gota passava acima da cabeça dele)
    POVO21.forEach(([k]) => contraluz(k, 0.8 * kl));
    _luzAlianca = true;
    _grupo = { nome: 'vocês', ks: ['a1', 'd3'], n: 2 };
  } else if (t < 54.88) {
    // ——— 22 · "as misericórdias firmes prometidas a Davi'.": a mulher e o homem de verde mais perto, as mãos em concha, a luz em CONTRALUZ atrás dos ombros (regra 128),
    //      serenos e firmes ———
    _cena = '22 misericordia'; _foco = ['a1', 'd3']; _alt = 0.30;
    amb('praca');
    const A1 = [A1P[0] + 0.2, A1P[1]], D3 = [D3P[0] - 0.05, D3P[1]], al = [(A1[0] + D3[0]) / 2, 1.05, (A1[1] + D3[1]) / 2];   // [revisão v108] as conchas vizinhas a ≥ 8% uma da outra
    camMove(t, 52.70, 54.88, pos(al, -6, 6.0, 0.25), pos(al, -5, 5.8, 0.25), al, al, 38);
    P_('a1', ...A1, { e: 'alegre', look: 0.4, cabeca: 17, ergue: 0.3, ...PERGUNTA_A });
    brilhaLonge('a1', 1);
    P_('d3', ...D3, { e: 'alegre', look: 0.4, ergue: 0.3, ...PERGUNTA_A });
    contraluz('a1', 0.8); contraluz('d3', 0.8); _luzAlianca = true;
  } else if (t < 58.04) {
    // ——— 23 · "no fim fica essa sensação de convite aberto:": Isaías de perto, sorrindo, ABRE os braços (palmas para cima): o convite ———
    _cena = '23 convite'; _foco = ['isaias']; _alt = 0.40;
    amb('praca');
    closeA(IS, 54.88, 58.04, 6, 4, 3.6, 3.4, 1.25);
    P_('isaias', ...IS, { e: t < 56.6 ? 'alegre' : fA(56.68, 58.0), look: 0, ...abreS(ease(t, 56.6, 57.1)) }); _falam.push('isaias');
  } else {
    // ——— 24 · "o que dá vida não tá à venda.": a banca do leite e a fonte correndo: o homem ainda oferece as moedas e o vendedor, sorrindo, RECUSA com a palma e oferece
    //      o PÃO; a câmera sobe e recua ———
    _cena = '24 venda'; _foco = ['homem', 'vend']; _alt = 0.25;
    amb('praca');
    const al = [(HV[0] + VV[0]) / 2 + 0.1, 1.0, -1.1]; camMove(t, 58.04, DUR, pos(al, 4, 6.4, 0.45), pos(al, 4, 6.9, 0.9), al, al, 40);
    P_('homem', ...HV, { e: t < 59.6 ? 'perplexo' : 'alegre', look: 0.5, ...MOEDAS_D, moedas: 'd', moedasK: 1, segura: true });
    const kn = ease(t, 59.45, 59.75), ng = 7 * Math.sin((t - 59.75) * 9) * pulso(t, 59.75, 0.8);
    P_('vend', ...VV, { e: 'alegre', look: -0.5, nega: ng, ...SOLTO_O, ...(kn > 0 ? { armL: gesto(NAO_E, kn).armL, bendL: gesto(NAO_E, kn).bendL, ...(kn > 0.5 ? { palmas: 'e', palmasK: 0.5 * sm((kn - 0.5) / 0.5) } : {}) } : {}), calice: 'd' });
    if (kn > 0.98) _nao = { k: 'vend', sd: -1 };
    _naoOk = 'vend'; _semPreco = { dono: 'homem', vend: 'vend', desde: 59.75, ate: DUR };
  }
  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
