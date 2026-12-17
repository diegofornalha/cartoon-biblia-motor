  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122] o estado do quadro (nada vem do quadro anterior: regra 198)
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = true; const cravada = t >= 38.4; ESTACA.visible = cravada; ESTACA_W.visible = cravada; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  const falaSenhor = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // o Senhor FALA (a voz vem da luz, que precisa SE VER: regra 42, auditada no pixel)
  const chaveMesa = () => { CHAVE_MESA(); _chaveMesa = true; };
  const SOBNA_D = { e: 'alegre', look: 0.1, ergue: 0.12 };   // o administrador convencido: o queixo erguido, sorriso
  if (t < 3.46) {
    // ——— 01 · "o sobna tá lá, bem instalado como administrador do palácio,": o SALÃO DO PALÁCIO (cortinas roxas, pedra, piso de lajes, a grande porta e a coluna);
    //      Sobna EM PÉ junto da mesa do cargo (a chave dourada em cima), com o MANTO DO CARGO vinho e dourado nos ombros, à vontade; a câmera chega devagar ———
    _cena = '01 palacio'; _foco = ['sobna']; _alt = 0.25;
    amb('salao'); _fora = false;
    const al = [SO[0] + 0.3, 1.1, SO[1] - 0.2]; camMove(t, 0, 3.46, pos(al, -20, 7.4, 0.6), pos(al, -17, 6.3, 0.5), al, al, 38);
    P_('sobna', ...SO, { ...SOBNA_D });
    chaveMesa(); mantoVestido('sobna');
  } else if (t < 5.56) {
    // ——— 02 · "achando que o cargo dele tá garantido.": Sobna de perto, satisfeito, o queixo erguido; em "garantido" (4,68) um aceno curto com a cabeça ———
    _cena = '02 garantido'; _foco = ['sobna']; _alt = 0.40;
    amb('salao'); _fora = false;
    closeA(SO, 3.46, 5.56, -18, -15, 3.3, 3.1, 1.3, 34, -0.05);
    const kn = Math.sin(Math.PI * clamp((t - 4.75) / 0.45));
    P_('sobna', ...SO, { ...SOBNA_D, queixo: 0.12 * kn });
    chaveMesa(); mantoVestido('sobna');
  } else if (t < 8.16) {
    // ——— 03 · "aí o senhor vira pra ele e manda, bem seco:": a LUZ do Senhor DESCE de fora do quadro diante da cortina roxa, à direita da mesa (o pé dela pousa no chão:
    //      a poça); em "vira" (6,32) Sobna VIRA a cabeça e os olhos para ela (regra 131) e o sorriso some (neutro, depois espantado e sério) ———
    _cena = '03 senhor'; _foco = ['sobna']; _alt = 0.27;
    amb('salao'); _fora = false;
    const al = [(SO[0] + LUZ_S.x) / 2 - 0.3, 1.2, (SO[1] + LUZ_S.z) / 2 + 0.3]; camMove(t, 5.56, 8.16, pos(al, -12, 9.0, 0.35), pos(al, -10, 8.6, 0.35), al, al, 36);
    const ko = ease(t, 6.15, 6.6);
    P_('sobna', ...SO, { e: t < 6.45 ? 'alegre' : t < 7.0 ? 'serenoN' : 'perplexo', look: lerp(0.1, 0.65, ko), cabeca: 4 * ko, ergue: 0.12 * (1 - ko) });
    _olhar = { k: 'sobna', lado: 1, a: 6.1, b: 6.7 };
    chaveMesa(); mantoVestido('sobna');
    if (t >= 5.62) luzS(FEIXE_O, ease(t, 5.62, 6.4), ease(t, 6.35, 6.75)); _luzPara = 'presenca';
  } else if (t < 11.75) {
    // ——— 04 · "'eu vou te afastar do teu cargo e te destituir da tua posição.'": a voz vem da LUZ (à direita); em "afastar" (8,66) Sobna baixa os olhos, triste;
    //      em "destituir" (10,05) ele mesmo TIRA o manto do cargo: as mãos nas pontas da capa (o cotovelo baixo), o pano sai dos ombros para a FRENTE, aberto entre as mãos
    //      (nunca passa no rosto), e desce dobrando até a bancada diante dele (ninguém o toca, nada de humilhação, nada voa) ———
    _cena = '04 destituir'; _foco = ['sobna']; _alt = 0.30;
    amb('salao'); _fora = false;
    const al = [(SO[0] + LUZ_S.x) / 2 - 0.3, 1.15, (SO[1] + LUZ_S.z) / 2]; camMove(t, 8.16, 11.75, pos(al, -27, 6.7, 0.3), pos(al, -25, 6.4, 0.3), al, al, 36);
    const k1 = ease(t, 9.95, 10.35), k2 = ease(t, 10.4, 10.95), k3 = ease(t, 11.0, 11.6);
    preCartao('sobna', ...SO, {});
    const arms = k3 > 0 ? giro(CAPA_M, mesaMaos('sobna'), k3) : giro(SOLTO_O, CAPA_M, k1);   // o antebraço gira por fora (o cotovelo fica embaixo)
    P_('sobna', ...SO, { e: t < 8.75 ? 'perplexo' : 'sad', look: lerp(0.65, 0.25, ease(t, 9.4, 9.8)), cabeca: 4 * (1 - ease(t, 9.4, 9.8)), queixo: 0.12 * ease(t, 8.7, 9.2) + 0.18 * ease(t, 11.0, 11.6), ...arms });
    if (k1 < 1 || t < 10.4) mantoVestido('sobna'); else if (k3 <= 0) mantoVesteMao('sobna', 1 - k2); else mantoNaMao('sobna', 1 - k3);
    _tira = { k: 'sobna', k1, k2, k3 };
    _cabisbaixo = t > 11.0 ? 'sobna' : null;
    chaveMesa();
    luzS(); falaSenhor(8.25, 11.61); _luzPara = 'presenca';
  } else if (t < 14.26) {
    // ——— 05 · "e do nada já vem o nome do substituto:": o manto dobrado assenta na bancada (11,8–12,2), as mãos o soltam (12,5–13,0) e Sobna fica ali, a cabeça
    //      baixando devagar; a câmera chega lenta ———
    _cena = '05 pousa'; _foco = ['sobna']; _alt = 0.30;
    amb('salao'); _fora = false;
    const al = [(SO[0] + LUZ_S.x) / 2 - 0.3, 1.3, (SO[1] + LUZ_S.z) / 2]; camMove(t, 11.75, 14.26, pos(al, -18, 8.0, 0.3), pos(al, -15, 7.3, 0.3), al, al, 36);
    preCartao('sobna', ...SO, {});
    const km = ease(t, 11.8, 12.2), kl = ease(t, 12.5, 13.0), M = mesaMaos('sobna');
    P_('sobna', ...SO, { e: 'sad', look: lerp(0.3, -0.15, ease(t, 13.0, 13.6)), queixo: 0.3 + 0.12 * ease(t, 12.6, 14.0), ...(kl > 0 ? reta(M, SOLTO_O, kl) : M) });
    if (km < 1) mantoMesaTroca('sobna', km); else mantoNaMesa();
    _cabisbaixo = 'sobna';
    chaveMesa();
    luzS(); _luzPara = 'presenca';
  } else if (t < 18.05) {
    // ——— 06 · "'naquele dia, vou chamar meu servo eliacim, filho de hilquias',": do outro lado do salão, diante da cortina roxa, o servo ELIACIM (túnica azul) e o pai
    //      HILQUIAS; em "chamar" (15,46) a LUZ desce de fora do quadro ATRÁS de Eliacim (só dele: o pai fica fora do cone, regra 80); ele ERGUE o rosto (regra 71: as
    //      pupilas no centro) e, em "servo eliacim" (15,93), pousa a mão DEITADA no alto do peito ("eu?", regra 183); em "hilquias" (17,36) o pai sorri, orgulhoso, para ele ———
    _cena = '06 chamar'; _foco = ['eliacim', 'hilquias']; _alt = 0.30;
    amb('salao'); _fora = false;
    const al = [(EC[0] + HC[0]) / 2 + 0.05, 1.12, (EC[1] + HC[1]) / 2]; camMove(t, 14.26, 18.05, pos(al, 4, 7.2, 0.35), pos(al, 2, 6.9, 0.35), al, al, 36);
    const ku = ease(t, 15.5, 15.95), kp = ease(t, 15.75, 16.25), kh = ease(t, 17.1, 17.55);
    P_('eliacim', ...EC, { e: t < 15.55 || t > 17.35 ? 'serenoN' : 'reverente', look: 0.0, ergue: 0.45 * ku * (1 - 0.6 * kp), queixo: 0.15 * kp, ...peitoB(kp * (1 - ease(t, 17.45, 17.85))) });
    if (t >= 16.3 && t < 17.45) _peito122 = { ks: ['eliacim'], desde: 16.3 };
    P_('hilquias', ...HC, { e: t < 17.15 ? 'serenoN' : 'alegre', look: lerp(0.0, -0.6, kh), cabeca: -4.5 * kh });
    _olhar = { k: 'hilquias', lado: -1, a: 17.05, b: 17.6 };
    feixeDesce('eliacim', FEIXE_O, ease(t, 14.0, 14.75)); _luzPara = 'eliacim'; falaSenhor(14.44, 17.91);
  } else if (t < 20.38) {
    // ——— 07 · "e é tipo… acabou a conversa.": câmera FIXA, aberta; Eliacim ATRAVESSA o salão da direita para a esquerda, por trás da bancada (regras 10/38: ≥ 1/3 da
    //      largura), até o LUGAR de Sobna; Sobna, cabisbaixo, dá um passo para trás e para a esquerda (abre lugar). Na bancada: o manto dobrado e a chave no suporte ———
    _cena = '07 conversa'; _foco = ['eliacim', 'sobna']; _alt = 0.25; _dirKey = 'vem';
    amb('salao'); _fora = false;
    const al = [EM[0] + 0.3, 1.0, EM[1]]; camAt(pos(al, -4, 9.0, 0.6), al, 38);
    const q = clamp((t - 18.15) / 1.8), x = lerp(EM[0] + 1.5, EM[0], q), anda = t > 18.15 && t < 19.95;
    P_('eliacim', x, EM[1], { e: 'serenoN', look: -0.4, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { eliacim: proj(x, 1.0, EM[1])[0] };
    const ks = clamp((t - 18.4) / 0.9);
    P_('sobna', lerp(SO[0], SO8[0], ks), lerp(SO[1], SO8[1], ks), { e: 'sad', look: 0.3, queixo: 0.35, ...(t > 18.4 && t < 19.3 ? passo(t, 6.5, 1) : {}) });
    _cabisbaixo = 'sobna';
    mantoNaMesa(); chaveMesa();
  } else if (t < 23.57) {
    // ——— 08 · "ele veste eliacim com a túnica e a faixa que eram do sobna": a LUZ desce ATRÁS de Eliacim (só dele); as FAÍSCAS saem dela e chegam ao manto dobrado na
    //      bancada (20,6–21,0) e o manto SOBE pela FRENTE do peito dele, abrindo, até assentar nos ombros (20,95–22,7: nunca acima do queixo, nunca some); ele ergue os
    //      olhos, reverente; Sobna fica à esquerda, atrás, de cabeça baixa, sem gesto nenhum ("que eram do sobna", 23,22) ———
    _cena = '08 veste'; _foco = ['eliacim', 'sobna']; _alt = 0.30;
    amb('salao'); _fora = false;
    const al = [(SO8[0] + EM[0]) / 2, 1.2, (SO8[1] + EM[1]) / 2]; camMove(t, 20.38, 23.57, pos(al, -20, 6.6, 0.3), pos(al, -18, 6.3, 0.3), al, al, 36);
    const kd = ease(t, 20.95, 22.7), ku = ease(t, 20.9, 21.5), kp = ease(t, 22.95, 23.4);
    P_('eliacim', ...EM, { e: t < 22.3 || t > 23.3 ? 'serenoN' : 'reverente', look: 0.35 * (1 - kd), ergue: 0.4 * ku * (1 - kd), queixo: 0.2 * kp });
    P_('sobna', ...SO8, { e: 'sad', look: 0.35, queixo: 0.35 });
    _cabisbaixo = 'sobna';
    if (t >= 22.75) mantoVestido('eliacim');
    else { const Av = poseCartao('eliacim', 300, 440), f = cam.position.clone().sub(Av).setY(0).normalize(); Av.addScaledVector(f, 0.03); mantoVoa(MANTO_MESA(), Av, F_MESA, F_VESTE, kd); }
    faiscas(atras(poseCartao('eliacim', 640, 640), 0.2), MANTO.m.position.clone(), ease(t, 20.45, 20.95), 1 - ease(t, 21.2, 21.5), t, 0.12, 0.85);   // [122 · revisão 2] também em ENXAME (nunca em fila)   // as faíscas chegam ao manto ANTES de ele subir (regra 50) e somem cedo (longe do rosto)
    _veste = { k: 'eliacim', kd };
    chaveMesa();
    feixeDesce('eliacim', FEIXE_O, ease(t, 20.38, 20.9)); _luzPara = 'eliacim';
  } else if (t < 25.75) {
    // ——— 09 · "e entrega o poder na mão dele,": Eliacim (já com o manto) e a CHAVE em pé no suporte da bancada, sob a luz; a mão direita vai até o ANEL (23,75–24,15),
    //      PEGA (encosta e ela sobe na mão: regra 102) e a ERGUE do mesmo jeito que estava, sem girar nem mudar de tamanho, em "mão" (24,62) ———
    _cena = '09 poder'; _foco = ['eliacim']; _alt = 0.40;
    amb('salao'); _fora = false;
    const al = [EM[0] + 0.22, 1.0, EM[1]]; camMove(t, 23.57, 25.75, pos(al, -12, 4.75, 0.45), pos(al, -10, 5.1, 0.45), al, al, 34);
    preCartao('eliacim', ...EM, {});
    const G = CHAVE_PEGA_MESA(), uG = uvVis('eliacim', G), PEGA = { ...SOLTO_O, ...ikBaixo(1, ...uG) };
    const ki = ease(t, 23.75, 24.15), ks = ease(t, 24.3, 24.62);
    P_('eliacim', ...EM, { e: t < 24.15 ? 'reverente' : 'serenoN', look: 0.25 * (1 - ks), queixo: 0.2 * (1 - ks), ...(ks <= 0 ? reta(SOLTO_O, PEGA, ki) : reta(PEGA, CHAVE_PEITO, ks)) });
    mantoVestido('eliacim');
    if (ks <= 0) { chaveMesa(); } else chaveTroca('eliacim', ks, uG);   // a chave anda COM a mão (a pega encostada nela)
    _pega = { nome: 'chave', naMao: ks > 0, tocando: ki >= 1 - 1e-6, mao: poseCartao('eliacim', ...bracoPos(_pose.eliacim.arms, 1).mao), grip: ks > 0 ? CHAVE_G.position.clone() : G, obj: CHAVE_G, dono: 'eliacim', lado: 1 };
    _pegaChave = { k: 'eliacim', ki, ks };
    _obj = ['chave', [CHAVE_G]]; _objMin = 0.10;   // [122 · revisão 1] em pé no suporte ela já tem o tamanho da mão
    feixeDesce('eliacim', FEIXE_O, 1); _luzPara = 'eliacim';   // o poder é dado SOB a luz (a mesma coluna do 08)
  } else if (t < 28.70) {
    // ——— 10 · "e é bem isso: 'vai ser um pai pra jerusalém e pra casa de judá.'": a RUA de Jerusalém (a muralha ao fundo); Eliacim, com o manto e a chave, diante do
    //      POVO (dois moradores); em "pai" (27,27) estende a palma ESQUERDA para cima para eles (regra 58), terno; eles sorriem. A voz vem da LUZ que desce do céu ATRÁS
    //      de Eliacim (só dele: a coluna nunca passa sobre outra pessoa, regra 80) ———
    _cena = '10 pai'; _foco = ['eliacim', 'pv1', 'pv2']; _alt = 0.25;
    amb('rua');
    const al = [RX - 0.55, 1.0, 0.3]; camMove(t, 25.75, 28.70, pos(al, 4, 9.2, 0.4), pos(al, 2, 8.9, 0.4), al, al, 38);
    const kp = ease(t, 26.95, 27.4) * (1 - ease(t, 28.0, 28.45));
    P_('eliacim', ...EJ, { e: t < 27.0 ? 'serenoN' : 'ternura', look: -0.55, ...CHAVE_PEITO, ...(kp > 0 ? { ...reta(CHAVE_PEITO, { ...CHAVE_PEITO, ...PALMA_EC }, kp) } : {}) });
    for (const k of ['pv1', 'pv2']) P_(k, ...PJ[k], { e: t < 27.4 + 0.05 * (k.length) ? 'serenoN' : 'alegre', look: 0.5 });
    mantoVestido('eliacim'); chaveNaMao('eliacim', 0);
    _grupo = { nome: 'jerusalém', ks: ['pv1', 'pv2'], n: 2 };
    feixeDesce('eliacim', FEIXE_O, 1, 1.15); falaSenhor(26.92, 28.54); _luzPara = 'eliacim';   // a coluna mais estreita: longe do povo (regra 80)
  } else if (t < 32.68) {
    // ——— 11 · "e o mais pesado é a chave da casa de davi indo pros ombros dele,": Eliacim de perto, a chave em pé na mão (a MESMA pose do 09/10: o braço sai do ombro,
    //      o cotovelo baixo); em "chave" (29,84) olha para ela (a chave inteira, ≥ 10% da altura: regra 27); em "ombros" (31,68) ela DEITA na diagonal sobre o ombro direito
    //      (a haste para dentro e para trás, longe do rosto); o braço não muda ———
    _cena = '11 ombros'; _foco = ['eliacim']; _alt = 0.40;
    amb('rua');
    closeA([EJ[0] + 0.2, EJ[1]], 28.70, 32.68, -16, -13, 4.5, 4.2, 1.2, 34, -0.05);
    const kc = ease(t, 29.55, 29.95), ko = ease(t, 31.15, 31.75);
    P_('eliacim', ...EJ, { e: t < 29.4 ? 'ternura' : 'serenoN', look: lerp(0.0, 0.35, kc) * (1 - ko), queixo: 0.18 * kc * (1 - ko), ...CHAVE_PEITO });
    mantoVestido('eliacim'); chaveNaMao('eliacim', ko);
    _ombroK = { k: 'eliacim', ko };
    _obj = ['chave', [CHAVE_G]]; _objMin = 0.10;
  } else if (t < 37.20) {
    // ——— 12 · "porque é 'o que ele abrir ninguém fecha, e o que ele fechar ninguém abre',": câmera FIXA; a GRANDE PORTA do palácio; Eliacim, à ESQUERDA dela (fora do
    //      giro da folha), leva a chave do ombro à FECHADURA do montante (32,9–33,45); em "abrir" (33,84) a folha da esquerda ABRE para o pátio (33,6–34,4, 75°: o pátio claro
    //      aparece); ninguém mais toca nela; em "fechar" (35,87) ela FECHA (35,6–36,4); a chave fica na fechadura. A luz do Senhor (a voz) diante da folha direita, fechada ———
    _cena = '12 abre fecha'; _foco = ['eliacim']; _alt = 0.30;
    amb('salao'); _fora = false;
    const al = [PORTA_X - 0.58, 1.55, -4.0]; camAt(pos(al, 6, 8.5, -0.3), al, 36);   // [122 · revisão 2] mais perto: Eliacim com ≥ 30% da altura
    const ka = ease(t, 33.6, 34.4), kf = ease(t, 35.6, 36.4), phi = 1.31 * (ka - kf), mov = (t > 33.55 && t < 34.45) || (t > 35.55 && t < 36.45);
    portaAbre(-1, phi);
    preCartao('eliacim', ...EP, {});
    const kk = ease(t, 32.9, 33.45), Gk = FECHADURA.clone().add(V3(-0.5, -0.02, 0.2)), FCH = { ...SOLTO_O, ...ikBaixo(1, ...uvVis('eliacim', Gk)) };
    P_('eliacim', ...EP, { e: 'serenoN', look: 0.45, cabeca: 3, ...reta(CHAVE_PEITO, FCH, kk) });
    mantoVestido('eliacim'); chaveFechadura('eliacim', kk);
    _portaG = { lado: -1, phi, movendo: mov, k: 'eliacim', chave: true };
    _obj = ['porta', [PORTA_PIV[0]]]; _objMin = 0.10;
    feixeChao(V3(PORTA_X + 0.33, 1.06, -3.95), FEIXE_O * 0.5, 1, 1); falaSenhor(33.32, 37.03); _luzPara = 'presenca';   // [122 · regra 15] mais fraca: o corte para o close do 13 (sem luz) não salta de brilho
  } else if (t < 38.40) {
    // ——— 13 · "como assim?": um cortesão de perto, intrigado (sobrancelhas de dúvida, nada de raiva), a pose aprovada de dúvida
    //      (as duas palmas abertas para cima, BAIXAS, ao lado do quadril; o cotovelo junto do corpo, nada de braço em T) ———
    _cena = '13 como assim'; _foco = ['cort1']; _alt = 0.40;
    amb('salao'); _fora = false;
    closeA(CORT.cort1, 37.20, 38.40, 10, 8, 3.6, 3.45, 1.3, 34, -0.05);
    P_('cort1', ...CORT.cort1, { e: 'perplexo', look: -0.3, cabeca: 3 * ease(t, 37.3, 37.7), ...reta(SOLTO_O, PERG2, ease(t, 37.3, 37.65)) });   // [122 · revisão 1] as palmas BAIXAS ao lado do quadril (a mão sob o queixo ficaria colada na barba dele)
  } else if (t < 41.62) {
    // ——— 14 · "aí o senhor ainda crava: 'vou fixar ele…'": de perto, o BLOCO de pedra e a ESTACA comprida de madeira em pé, meio para fora; a LUZ já está sobre ela
    //      (acende 38,4–39,5); as FAÍSCAS saem da coluna e chegam à cabeça da estaca (39,7–40,5: regra 50) e, em "fixar" (40,62), ela DESCE e entra no bloco (40,62–41,2), firme ———
    _cena = '14 crava'; _foco = []; _alt = 0; _insert = true;
    amb('salao'); _fora = false;
    const al = [ESTACA_P.x, 0.98, ESTACA_P.z]; camMove(t, 38.40, 41.62, pos(al, 10, 3.9, 0.25), pos(al, 8, 3.7, 0.25), al, al, 36);
    const kc = ease(t, 40.62, 41.2); estaca(TESTE === 'estacaParada' ? 0 : kc); _estacaK = kc;
    const F0 = V3(ESTACA_P.x, 1.06, ESTACA_P.z - 0.4); feixeChao(F0, FEIXE_O * 0.55 * (0.12 + 0.88 * clamp((t - 38.4) / 1.3)), 1, clamp((t - 38.4) / 1.1));   // [122 · revisão 1] acesa ANTES da ação (rampa curta: brilho ≤ 30 em 0,5 s)
    faiscas(V3(F0.x - 0.45, 1.75, F0.z + 0.2), estacaTopo(), ease(t, 39.7, 40.5), 1, t, 0.35, 1);   // [122 · revisão 2] o ENXAME espalhado; cada faísca some ao chegar (nenhuma fila parada)
    _obj = ['estaca', [ESTACA]]; _objMin = 0.10;
    falaSenhor(40.47, 43.07); _luzPara = 'estaca';
  } else if (t < 43.25) {
    // ——— 15 · "como uma estaca em lugar firme",": Eliacim (manto, a chave no ombro) EM PÉ junto da estaca cravada (à direita dele, na altura do quadril), RECEBENDO a luz
    //      (a coluna desce atrás dele); sereno e firme, o queixo um pouco erguido ———
    _cena = '15 firme'; _foco = ['eliacim']; _alt = 0.35;
    amb('salao'); _fora = false;
    const al = [EE[0] + 0.3, 1.15, EE[1]]; camMove(t, 41.62, 43.25, pos(al, 2, 6.4, 0.2), pos(al, 0, 6.2, 0.2), al, al, 36);
    P_('eliacim', ...EE, { e: 'serenoN', look: 0.2, ergue: 0.1, ...CHAVE_PEITO });
    mantoVestido('eliacim'); chaveNaMao('eliacim', 1);
    feixeDesce('eliacim', FEIXE_O * 0.55, 1); falaSenhor(40.47, 43.07); _luzPara = 'eliacim';   // [122 · regra 15] mais fraca que no 14: o brilho desce em degraus até o 16
    _obj = ['estaca', [ESTACA, ESTACA_W]]; _objMin = 0.10;
  } else if (t < 45.38) {
    // ——— 16 · "tipo um trono de honra pra família dele,": o TRONO de ouro a TRÊS QUARTOS no estrado, à esquerda, inteiro e livre (nada na frente dele); à direita a
    //      FAMÍLIA de Eliacim (a esposa e o pai Hilquias); em "trono" (43,69) os dois VIRAM a cabeça para o trono; em "família" (44,53) sorriem. Ninguém senta (regra 196).
    //      [122 · revisão 2] Eliacim (e a chave no ombro) fica fora deste plano: com o trono inteiro e três pessoas a ≥ 27% da altura, a chave saía pela borda ———
    _cena = '16 trono'; _foco = ['hilquias', 'esposa']; _alt = 0.27;
    amb('salao'); _fora = false;
    const al = [TRONO.x + T16.al, 1.0, T16.z]; camMove(t, 43.25, 45.38, pos(al, T16.y0, T16.d0, 0.2), pos(al, T16.y1, T16.d1, 0.2), al, al, 38);
    const kv = ease(t, 43.5, 43.9);
    for (const k of ['hilquias', 'esposa']) P_(k, ...FAM[k], { e: t < 44.45 + 0.04 * k.length ? 'serenoN' : 'alegre', look: lerp(-0.1, -0.55, kv), cabeca: -4.5 * kv });
    _olhar = { k: 'hilquias', lado: -1, a: 43.45, b: 43.95 };
    _inteiros = [['trono', [TRONO_G]]];
    _grupo = { nome: 'família', ks: ['hilquias', 'esposa'], n: 2 };
  } else if (t < 47.16) {
    // ——— 17 · "estável e reconhecido.": os dois cortesãos de perto RECONHECEM Eliacim (à direita, fora do quadro): olham para ele e pousam a mão DEITADA no ALTO do peito,
    //      a cabeça um pouco baixa (respeito) em "reconhecido" (46,10) ———
    _cena = '17 reconhecido'; _foco = ['cort1', 'cort2']; _alt = 0.30;
    amb('salao'); _fora = false;
    const al = [(CORT.cort1[0] + CORT.cort2[0]) / 2, 1.1, (CORT.cort1[1] + CORT.cort2[1]) / 2]; camMove(t, 45.38, 47.16, pos(al, -8, 4.9, 0.35), pos(al, -6, 4.7, 0.35), al, al, 36);
    const kr = ease(t, 45.9, 46.35);
    P_('cort1', ...CORT.cort1, { e: t < 46.2 ? 'serenoN' : 'alegre', look: 0.5, queixo: 0.35 * kr });   // cort1 (de barba) só INCLINA a cabeça: a mão no peito alto encostaria na barba
    P_('cort2', ...CORT.cort2, { e: 'serenoN', look: 0.5, queixo: 0.2 * kr, ...peitoB(kr) });
    if (t >= 46.4) _peito122 = { ks: ['cort2'], desde: 46.4 };
    _grupo = { nome: 'os que reconhecem', ks: ['cort1', 'cort2'], n: 2 };
  } else if (t < 51.02) {
    // ——— 18 · "no fim, a transferência é total: sobna sai, eliacim assume,": câmera FIXA, o salão aberto; Sobna (sem o manto) à esquerda, Eliacim (manto e chave) à direita;
    //      em "sobna sai" (49,40) Sobna se vira e SAI andando para a ESQUERDA, cabisbaixo, sem pressa, até a borda (regra 38); em "assume" (50,53) Eliacim dá um passo para o MEIO ———
    _cena = '18 sai assume'; _foco = t < 49.66 ? ['sobna', 'eliacim'] : ['eliacim']; _alt = 0.25; _dirKey = 'sai';
    amb('salao'); _fora = false;
    const al = [SL - 0.025, 1.0, (SF[1] + EF[1]) / 2]; camAt(pos(al, 0, 8.8, 0.5), al, 38);   // [122 · revisão 2] o mesmo quadro de antes; Eliacim 0,2 m mais para dentro (a chave a ≥ 5% da borda)
    const q = clamp((t - 49.64) / 1.36), xs = lerp(SF[0], SF[0] - 2.0, q), andaS = t > 49.64 && t < 51.0;   // [122 · revisão 2] começa a andar EM "sai" (49,64), ~1,5 m/s, e sai do quadro antes do corte
    P_('sobna', xs, SF[1], { e: 'sad', look: -0.5, queixo: 0.35, ...(andaS ? passo(t, 6.0) : {}) });
    _partida = { sobna: proj(xs, 1.0, SF[1])[0] }; _sai = { ks: ['sobna'], desde: 49.66 };
    const qe = clamp((t - 50.3) / 0.65), xe = lerp(EF[0], EF[0] - 0.8, qe);
    P_('eliacim', xe, EF[1], { e: 'serenoN', look: -0.2, ...CHAVE_PEITO, ...(t > 50.3 && t < 50.95 ? passo(t, 6.5, 1) : {}) });
    mantoVestido('eliacim'); chaveNaMao('eliacim', 1);
    _cabisbaixo = 'sobna';
  } else {
    // ——— 19 · "e a confiança do povo muda de endereço num instante.": o POVO no salão (os cortesãos e gente da cidade) olha para onde Sobna saiu (à esquerda) e, em
    //      "muda" (52,18), VIRA a cabeça e os olhos para ELIACIM (à direita, no quadro, com o manto e a chave: regra 131), sorri e pousa a mão no alto do peito (confiança) ———
    _cena = '19 confianca'; _foco = ['cort1', 'pv1', 'cort2', 'eliacim']; _alt = 0.25;
    amb('salao'); _fora = false;
    TRONO_G.visible = false;   // [122 · revisão 2] o trono (à direita, fora da ação) não entra: sobrava uma fatia dele na borda
    const al = [SL + 0.44, 1.05, 0.2]; camMove(t, 51.02, DUR, pos(al, -6, 9.72, 0.5), pos(al, -5.2, 9.7, 0.5), al, al, 38);
    const kv = ease(t, 51.95, 52.4), kpp = ease(t, 52.55, 53.0);
    for (const k of ['cort1', 'pv1', 'cort2']) P_(k, ...POVO_S[k], { e: t < 52.3 ? 'serenoN' : 'alegre', look: lerp(-0.55, 0.6, kv), cabeca: lerp(-3, 4.5, kv) });   // [122 · revisão 1] VIRAM para Eliacim e sorriem (a mão no peito no plano aberto ficaria a < 3% da barba/capuz)
    P_('eliacim', ...POVO_S.eliacim, { e: t < 52.4 ? 'serenoN' : 'ternura', look: -0.45, ...CHAVE_PEITO });
    mantoVestido('eliacim'); chaveNaMao('eliacim', 1, 102, 190);
    _olhar = { k: 'pv1', lado: 1, a: 51.9, b: 52.45 };
    _grupo = { nome: 'o povo', ks: ['cort1', 'pv1', 'cort2'], n: 3 };
    _confia = { ks: ['cort1', 'pv1', 'cort2'], kv };
  }
