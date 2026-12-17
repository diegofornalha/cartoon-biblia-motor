  // ═════════ [126] os PLANOS (tempos CONFERIDOS no áudio: JSON + whisper.cpp + silêncios; ver partes/corrigir_tempos.py e partes/tempos_126.json) ═════════
  LUZ_CHAO.visible = false; FEIXE_JAN.visible = false; _luzJan = null; ELOS.forEach(m => m.visible = false); ARG_PULSO.visible = false; _corrente = null;
  COMIDA.forEach(m => m.visible = t < 40);
  { const semMesa = (t >= 14.45 && t < 18.30) || (t >= 35.25 && t < 37.00) || (t >= 45.95 && t < 47.78) || (t >= 51.35 && t < 53.05);   // [rodada 3] 09, 19, 25, 27: a mesa FORA do quadro (só entraria uma tira na borda)
    MESA_PECAS.forEach(m => m.visible = !semMesa); if (semMesa) COMIDA.forEach(m => m.visible = false); }   // [rodada 2] a comida da mesa SAI de cena antes do pedido (40 s): nada de prato, fruteira ou pão à vista até o fim (P1b)
  _danca = null; _juraP = null; _elipse = null; _fria = null; _confuso = null; _triste = null; _protege = null; _sepulta = null;
  _props = {}; ESC.jovem = 0.92;   // a filha de Herodias é JOVEM (um pouco menor que os adultos)
  const cc = (p, l, f) => camAt(p, l, f);
  const dentro = () => { _fora = false; };   // salão, cela e corredor: interior (sem céu: regra 89)
  const J_ = (x, z, p) => P_('joao', x, z, { e: 'serenoN', ...p });
  const H_ = (x, z, p) => P_('herodes', x, z, { e: 'serenoN', ...p });
  const HD_ = (x, z, p) => P_('herodias', x, z, { e: 'serenoN', ...p });   // [rodada 3] Herodias FRIA: o 'serenoN' (olhos abertos, BOCA FECHADA E RETA, sem testa franzida, sem bochecha corada); o 'calmo' tinha o sorrisinho
  const fRe = (a, b) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? 'falaN' : 'serenoN';   // a fala dela: a boca 'falaN' (aberta, cantos para baixo: séria, nunca sorriso) alternando com a reta (o 'talk' é proibido: lê como fala alegre)
  const JV_ = (x, z, p) => P_('jovem', x, z, { e: 'alegre', ...p });
  const fCa = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  // a corrente PRESA no pulso direito de João (da argola da parede até o pulso)
  // [rodada 2 · regra 61] nos planos com João a mancha de luz da janela fica aos PÉS DELE (k −2: x CEL−0,45), não em Herodes
  const correnteJ = () => corrente(ARGOLA_C, maoW('joao', 1).add(V3(0, 0.01, 0)), 1.6, 1);
  // os convidados atrás da mesa (a expressão e o olhar de cada um)
  const convidados = (p = {}, ks = ['far1', 'far2', 'merc']) => { for (const k of ks) P_(k, ...CONV[k], { e: 'alegre', look: 0.3, ...p, ...(p[k] || {}) }); };
  if (t < 1.30) {
    // ——— 01 · "joão batista tá lá,": João na rua, de perto (o momento-título, ≥ 40%), sereno e firme (o queixo um pouco erguido); a câmera chega devagar ———
    _cena = '01 joao'; _foco = ['joao']; _alt = 0.40; _prot = 'joao';
    amb('ruaC');
    closeA(JO_R, 0, 1.30, -8, -5, 3.6, 3.35, 1.25, 34, -0.05);
    J_(...JO_R, { e: 'serenoN', look: 0.05, ergue: 0.25 });
  } else if (t < 3.30) {
    // ——— 02 · "firme, falando as coisas na lata,": câmera FIXA, mais aberta; João FALA com os dois que ouvem (à esquerda), a palma ESQUERDA para cima (regras 58/75) ———
    _cena = '02 na lata'; _foco = ['joao', 'am1', 'mul1']; _alt = 0.25;
    amb('rua');
    const al = [(JO_R[0] + OUV.mul1[0]) / 2, 0.95, 0.3]; cc(pos(al, 0, 9.2, 0.35), al, 38);
    J_(...JO_R, { e: fCa(1.68, 3.16), look: -0.5, ergue: 0.25, ...reta(SOLTO_O, TU_EB, ease(t, 1.75, 2.2)) });
    for (const k of ['am1', 'mul1']) P_(k, ...OUV[k], { e: 'serenoN', look: 0.5 });
    _falam.push('joao');
  } else if (t < 4.88) {
    // ——— 03 · "e a vida dele vira uma tensão": de outro ângulo (3/4 pela direita); os dois SOLDADOS chegam pela DIREITA andando e param; João VIRA a cabeça para eles,
    //      sério (sem medo); os que ouvem se encolhem (a tensão) ———
    _cena = '03 tensao'; _foco = ['joao', 's1', 's2']; _alt = 0.25;
    amb('rua');
    const al = [RX + 1.2, 0.95, 0.1]; cc(pos(al, 8, 9.5, 0.35), al, 38);
    const ko = ease(t, 3.95, 4.35);
    J_(...JO_R, { e: 'serenoN', look: lerp(-0.4, 0.55, ko), cabeca: 4 * ko, ergue: 0.2, ...reta(TU_EB, SOLTO_O, ease(t, 3.3, 3.75)) });
    
    for (const [k, i] of [['s1', 0], ['s2', 1]]) { const q = clamp((t - 3.4 - 0.1 * i) / 0.45), x = lerp(SOLD_R[k][0] + 0.3, SOLD_R[k][0], q), anda = q > 0 && q < 1;   // (já DENTRO do quadro no 1º quadro: entram andando os últimos passos)
      P_(k, x, SOLD_R[k][1], { e: 'serenoN', look: -0.55, ...(anda ? passo(t, 6.5, i) : {}) }); }
    _olhar = { k: 'joao', lado: 1, a: 3.9, b: 4.45 };
  } else if (t < 6.48) {
    // ——— 04 · "porque herodes manda prender": o SALÃO do palácio; Herodes ao lado do trono dá a ORDEM ao soldado (à direita) com a palma para cima, sério ———
    _cena = '04 manda prender'; _foco = ['herodes', 's1']; _alt = 0.25; dentro();
    amb('salao');
    const al = [(HR[0] + SOLD_P[0]) / 2, 0.95, (HR[1] + SOLD_P[1]) / 2]; camMove(t, 4.88, 6.48, pos(al, -4, 7.4, 0.3), pos(al, -2, 7.15, 0.3), al, al, 38);
    H_(...HR, { e: t < 5.7 ? 'serenoN' : fCa(5.72, 6.45), look: 0.5, ...reta(SOLTO_O, TU_HD, ease(t, 5.6, 6.0)) });
    P_('s1', ...SOLD_P, { e: 'serenoN', look: -0.5, queixo: 0.25 * Math.sin(Math.PI * clamp((t - 6.0) / 0.4)) });
    _falam.push('herodes');
  } else if (t < 7.78) {
    // ——— 05 · "e acorrentar ele": a CELA; o soldado (à direita, na frente) leva a ponta da corrente do chão até o PULSO de João e a prende; João olha a corrente, sereno ———
    _cena = '05 acorrentar'; _foco = ['joao', 's1']; _alt = 0.25; dentro();
    amb('cela');
    const al = [JC[0] - 0.6, 1.0, JC[1] + 0.3]; cc(pos(al, -12, 6.0, 0.4), al, 38);   // (o soldado agora à ESQUERDA de João: no 04 ele estava à direita, nada de jump cut)
    J_(...JC, { e: 'serenoN', look: 0.35, queixo: 0.2 * ease(t, 6.7, 7.0) });
    const S = [JC[0] - 1.05, JC[1] + 0.45];   // (o soldado ACABOU de prender a corrente no pulso e está parado, ao lado; as mãos nunca encostam em João)   // (o soldado ACABOU de prender a corrente no pulso e dá um passo para trás: as mãos nunca encostam em João)
    P_('s1', ...S, { e: 'serenoN', look: 0.5, ...SOLTO_O });
    correnteJ();
  } else if (t < 10.00) {
    // ——— 06 · "por causa da herodias, que agora tá com herodes.": o salão; HERODIAS (à esquerda) ao lado de HERODES (à direita): ela olha para ele, ele para ela ———
    _cena = '06 herodias'; _foco = ['herodias', 'herodes']; _alt = 0.25; dentro();
    amb('salao');
    const al = [(HD_R[0] + HR[0]) / 2, 0.95, (HD_R[1] + HR[1]) / 2]; camMove(t, 7.78, 10.00, pos(al, 6, 8.6, 0.3), pos(al, 3, 8.2, 0.3), al, al, 38);
    HD_(...HD_R, { e: 'serenoN', look: 0.5, cabeca: 3 });
    H_(...HR, { e: 'serenoN', look: -0.45 });
  } else if (t < 11.60) {
    // ——— 07 · "joão encara herodes e manda:": a CELA; Herodes veio ouvi-lo (à direita); João, acorrentado, ENCARA Herodes, firme (o queixo erguido), e começa a falar ———
    _cena = '07 encara'; _foco = ['joao', 'herodes']; _alt = 0.25; dentro();
    amb('cela');
    const al = [(JC[0] + HC[0]) / 2, 0.95, (JC[1] + HC[1]) / 2]; camMove(t, 10.00, 11.60, pos(al, -10, 6.8, 0.35), pos(al, -8, 6.6, 0.35), al, al, 38);
    const ko = ease(t, 10.2, 10.6);
    J_(...JC, { e: 'serenoN', look: lerp(0.2, 0.6, ko), cabeca: 4 * ko, ergue: 0.3 * ko });
    H_(...HC, { e: 'serenoN', look: -0.5 });
    correnteJ(); luzJanela(0.8, -2.0);
    _olhar = { k: 'joao', lado: 1, a: 10.15, b: 10.7 };
  } else if (t < 14.45) {
    // ——— 08 · "'não te é permitido viver com a mulher do teu irmão'": João de perto; em "não" a palma à frente do PEITO (o "não", regra 3), firme e calmo ———
    _cena = '08 nao te e permitido'; _foco = ['joao']; _alt = 0.40; _prot = 'joao'; dentro();
    amb('celaC');
    closeA(JC, 11.60, 14.45, -16, -12, 3.5, 3.3, 1.3, 34, -0.04);
    const kn = ease(t, 11.62, 12.0) * (1 - ease(t, 13.9, 14.35));
    const jp = v => { const g = gesto(v === undefined ? NAO_JE : { ...NAO_JE, ...ikBaixo(-1, 305, v) }, kn); if (kn < 0.97) delete g.palmas;   // (a palma só abre com o punho JÁ no lugar: no caminho ela passa mais alta, junto da barba)
      return { e: fCa(11.64, 14.28), look: 0.55, cabeca: 3, ergue: 0.3, ...g, ...(kn >= 0.97 ? { palmasK: NAO_JE.palmasK } : {}) }; };
    J_(...JC, jp());
    if (TESTE === 'maoBarba29' && kn >= 1) { let lo = 520, hi = 600; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; J_(...JC, jp(m)); const d = maoBarba('joao', -1); if (d === null || d < 0.029) lo = m; else hi = m; } J_(...JC, jp(hi)); }   // (P12) NO LIMITE: o punho onde as pontas ficam a 2,9%   // [rodada 2] o "não" com a mão ESQUERDA (a SEM corrente): a palma à frente do peito, abaixo da barba, cotovelo para fora; a direita (a da corrente) fica solta embaixo
    _falam.push('joao'); if (kn >= 0.97) _naoOk = 'joao';   // [rodada 3] sem o _nao herdado (punho em v 495–525: com o cabelo/barba LONGOS de João as pontas ficavam na barba); o "não" é a palma vertical abaixo da barba, conferida pela P12 correnteJ(); luzJanela(0.8, -2.0);
  } else if (t < 18.30) {
    // ——— 09 · "e herodias fica guardando rancor, querendo matar ele, só que não consegue": Herodias de perto, sozinha, de olhar duro para o lado (a cela); a câmera
    //      chega perto devagar; em "não consegue" ela baixa o rosto, contrariada (nada de violência) ———
    _cena = '09 rancor'; _foco = ['herodias']; _alt = 0.40; _prot = 'herodias'; dentro();
    amb('salaoH');
    closeA(HD_P, 14.45, 18.30, 10, 6, 3.7, 3.25, 1.3, 34, -0.04);
    HD_(...HD_P, { e: 'serenoN', look: -0.55, cabeca: -3, queixo: 0.25 * ease(t, 17.75, 18.15), ...MAOS_J });
    _fria = { k: 'herodias' };
  } else if (t < 20.66) {
    // ——— 10 · "porque herodes teme joão e até protege,": a CELA; Herodes TEME (olha João com medo e respeito); o soldado dá um passo para João e, em "protege", Herodes
    //      vira para o soldado e mostra a PALMA (pare): o soldado para ———
    _cena = '10 protege'; _foco = ['herodes', 'joao', 's1']; _alt = 0.25; dentro();
    amb('cela');
    const al = [CEL + 0.8, 0.95, -1.05]; cc(pos(al, 4, 9.1, 0.4), al, 38);
    const kv = ease(t, 19.9, 20.25);
    J_(...JC, { e: 'serenoN', look: 0.5, ergue: 0.2 });
    const kp = ease(t, 19.6, 19.95) * (1 - ease(t, 20.46, 20.64)), ph = reta(SOLTO_O, PARE_H, kp); if (kp < 0.97) delete ph.palmas;   // (a palma só fica vertical com o braço JÁ estendido: no caminho ela passa diante da barba)
    H_(...HC, { e: 'medo', look: lerp(-0.5, 0.55, kv), cabeca: 4 * kv, ...ph });   // [rodada 2] o "PARE" de volta: a palma DIREITA vertical para o soldado, o braço estendido para o lado (u ≥ 466: longe da barba), firme de 19,95 a 20,46 (0,51 s)   // (o braço DIREITO estendido para o soldado: "deixa ele"; a palma vertical batia na barba longa de Herodes)   // (a palma desce antes do corte: no close do 11 ela não fica junto da barba)
    const q = clamp((t - 19.3) / 0.3), x = lerp(SC[0], SC[0] - 0.2, q);
    P_('s1', x, SC[1], { e: 'serenoN', look: -0.5, ...(q > 0 && q < 1 ? passo(t, 6.5) : {}) });
    correnteJ(); luzJanela(0.8, -2.0);
    if (t < 20.5) _protege = { k: 'herodes', a: 19.95, b: 20.46 };
  } else if (t < 23.10) {
    // ——— 11 · "mesmo ficando todo confuso quando ouve.": Herodes de perto na cela (o primeiro plano), CONFUSO, olhando para João, que fala lá atrás à esquerda ———
    _cena = '11 confuso'; _foco = ['herodes']; _alt = 0.40; _prot = 'herodes'; dentro();
    amb('celaC');
    const al = [HC[0] + 0.05, 1.3, HC[1]]; camMove(t, 20.66, 23.10, pos(al, 32, 3.5, -0.05), pos(al, 30, 3.3, -0.05), al, al, 34);
    H_(...HC, { e: t < 21.5 ? 'medo' : t < 22.75 ? 'confuso' : 'serenoN', look: lerp(0.55, -0.6, ease(t, 20.9, 21.3)), cabeca: lerp(4, -4, ease(t, 20.9, 21.3)), ...SOLTO_O });
    _confuso = { k: 'herodes' };   // (João fala fora do quadro, à esquerda: o fundo do close é só a parede da cela)
  } else if (t < 25.00) {
    // ——— 12 · "aí chega o aniversário de herodes,": o SALÃO em festa (as lamparinas acesas); Herodes chega ao lado do trono, sorrindo; os convidados atrás da mesa ———
    _cena = '12 aniversario'; _foco = ['herodes']; _alt = 0.25; dentro();
    amb('salaoW');
    const al = [PAL + 1.2, 1.0, -1.6]; cc(pos(al, 0, 9.0, 0.5), al, 38);
    const q = clamp((t - 23.2) / 1.2), x = lerp(HR[0] - 1.2, HR[0], q);
    H_(x, HR[1], { e: t < 23.5 ? 'serenoN' : 'alegre', look: 0.2, ...(q > 0 && q < 1 ? passo(t, 6.0) : {}) });   // (os convidados só entram no 13: aqui o salão é dele)
  } else if (t < 26.90) {
    // ——— 13 · "banquete cheio de gente importante,": a MESA do banquete (pães, frutas, jarros); os convidados de turbante e manto rico, EM PÉ atrás do tampo, conversam ———
    _cena = '13 banquete'; _foco = ['far1', 'far2', 'merc']; _alt = 0.25; dentro();
    amb('salao');
    const al = [MESA_B.x, 1.3, MESA_B.z - 0.6]; camMove(t, 25.00, 26.90, pos(al, -4, 7.8, 0.9), pos(al, -2, 7.5, 0.85), al, al, 38);   // (alta: o tampo fica em baixo, ≤ 15%: regra 9)
    convidados({ far1: { e: fA(25.2, 26.0), look: 0.5 }, far2: { look: -0.5 }, merc: { e: fA(26.0, 26.8), look: -0.5 } });
    _falam.push('far1', 'merc'); _grupo = { nome: 'gente importante', ks: ['far1', 'far2', 'merc'], n: 3 };
  } else if (t < 28.35) {
    // ——— 14 · "e a filha de herodias entra": junto da GRANDE PORTA; Herodias (à esquerda) e a filha, que entra pela porta e anda para o meio do salão (para a DIREITA) ———
    _cena = '14 entra'; _foco = ['jovem', 'herodias']; _alt = 0.25; dentro();
    amb('salao');
    const al = [PAL - 2.5, 0.95, -1.3]; cc(pos(al, -2, 8.2, 0.35), al, 38);
    HD_(...HD_E, { e: 'serenoN', look: -0.5 });
    const q = clamp((t - 26.9) / 1.3), x = lerp(PAL - 3.65, PAL - 2.4, q), z = lerp(-1.9, -1.5, q);   // (vem da porta, à esquerda, já dentro do quadro)
    JV_(x, z, { e: 'alegre', look: 0.4, ...(q < 1 ? passo(t, 6.5) : {}) });
    _partida = { jovem: proj(x, 1.0, z)[0] }; _dirKey = 'vai';
  } else if (t < 30.10) {
    // ——— 15 · "e dança, agradando geral.": a DANÇA recatada diante da mesa: passinhos num círculo pequeno, o corpo balança um pouco, os braços ABERTOS e baixos (nada acima
    //      do ombro, nenhum giro); os convidados e Herodes sorriem ———
    _cena = '15 danca'; _foco = ['jovem', 'far2', 'merc']; _alt = 0.25; dentro();
    amb('salaoW');
    const al = [PAL + 0.38, 1.0, -1.9]; cc(pos(al, 0, 8.0, 0.45), al, 38);   // (ao lado da ponta da mesa: dois convidados olhando, a dança longe das cabeças deles)
    const ph = (t - 28.35) * 3.4, x = DANCA[0] + 0.15 * Math.sin(ph), z = DANCA[1] + 0.3 * Math.cos(ph);   // (um círculo pequeno, de passo constante: nada de passo parado)
    JV_(x, z, { e: 'alegre', look: 0.3 * Math.sin(ph), lean: 3 * Math.sin(ph * 2), ...reta(SOLTO_O, DANCA_P, ease(t, 28.4, 28.8)), walk: t * 5, bob: -Math.abs(Math.sin(t * 5)) * 0.01 });
    convidados({ look: 0.45 }, ['far2', 'merc']);
    _danca = { k: 'jovem' }; _grupo = { nome: 'agradando geral', ks: ['far2', 'merc'], n: 2 };
  } else if (t < 31.70) {
    // ——— 16 · "do nada herodes se empolga": Herodes de perto, o sorriso cresce e as mãos se ABREM (palmas para cima, cotovelos junto do corpo: nada acima do ombro) ———
    _cena = '16 empolga'; _foco = ['herodes']; _alt = 0.40; _prot = 'herodes'; dentro();
    amb('salaoC');
    closeA(HR, 30.10, 31.70, -10, -7, 3.6, 3.35, 1.3, 34, -0.04);
    H_(...HR, { e: 'alegre', look: -0.4, ...reta(SOLTO_O, PERGUNTA_A, ease(t, 30.9, 31.35)) });
  } else if (t < 33.48) {
    // ——— 17 · "e fala pra ela: 'pede o que quiser',": a jovem (à esquerda) e Herodes (à direita); ele estende a palma ESQUERDA para cima para ela ———
    _cena = '17 pede'; _foco = ['jovem', 'herodes']; _alt = 0.25; dentro();
    amb('salao');
    const al = [(JV_H[0] + HR[0]) / 2, 0.95, (JV_H[1] + HR[1]) / 2]; camMove(t, 31.70, 33.48, pos(al, 2, 6.6, 0.3), pos(al, 0, 6.35, 0.3), al, al, 38);
    H_(...HR, { e: t < 32.4 ? 'alegre' : fA(32.52, 33.36), look: -0.5, ...(t < 33.1 ? reta(PERGUNTA_A, TU_HE, ease(t, 31.75, 32.3)) : reta(TU_HE, SOLTO_O, ease(t, 33.1, 33.42))) });
    JV_(...JV_H, { e: 'alegre', look: 0.5, ...MAOS_J });
    _falam.push('herodes');
  } else if (t < 35.25) {
    // ——— 18 · "e ainda jura:": Herodes de perto; a mão esquerda DEITADA no peito (o juramento: regras 183/199), sério e solene ———
    _cena = '18 jura'; _foco = ['herodes']; _alt = 0.40; _prot = 'herodes'; dentro();
    amb('salaoC');
    closeA(HR, 33.48, 35.25, -6, -3, 3.5, 3.3, 1.3, 34, -0.04);
    const kp = ease(t, 33.55, 34.0) * (1 - ease(t, 34.95, 35.22));
    H_(...HR, { e: t < 34.55 ? 'alegre' : fA(34.59, 35.25), look: -0.3, ...gesto(PEITO_H, kp) });
    if (kp >= 1) _maoPeito = { k: 'herodes', desde: 34.0 };
    _falam.push('herodes');
  } else if (t < 37.00) {
    // ——— 19 · "'até metade do meu reino eu te dou'.": mais aberto: a jovem (à esquerda) e Herodes; a mão no peito; em "reino" ele ABRE o braço direito para o salão
    //      (palma para cima) e em "te dou" volta a palma para ela ———
    _cena = '19 reino'; _foco = ['jovem', 'herodes']; _alt = 0.25; dentro();
    amb('salao');
    const al = [(JV_H[0] + HR[0]) / 2 + 0.3, 1.0, (JV_H[1] + HR[1]) / 2]; cc(pos(al, -8, 7.6, 0.35), al, 38);
    const kr = ease(t, 35.5, 35.95) * (1 - ease(t, 36.15, 36.55)), kt = ease(t, 36.3, 36.7);
    const braco = kr > 0 ? reta(SOLTO_O, TU_HD, kr) : reta(SOLTO_O, TU_HE, kt);
    H_(...HR, { e: fA(35.25, 36.85), look: kr > 0.3 ? 0.3 : -0.45, ...braco });
    JV_(...JV_H, { e: 'alegre', look: 0.5, ...MAOS_J });
    _falam.push('herodes');
  } else if (t < 38.15) {
    // ——— 20 · "ela sai correndo": câmera FIXA e aberta; a jovem CORRE para a ESQUERDA atravessando o salão (≥ 1/3 da largura) ———
    _cena = '20 correndo'; _foco = ['jovem']; _alt = 0.25; dentro();
    amb('salaoW');
    const al = [PAL - 0.35, 1.0, -0.95]; cc(pos(al, 0, 8.8, 0.4), al, 38);
    const q = clamp((t - 37.2) / 0.9), x = lerp(PAL + 0.65, PAL - 1.35, q);
    JV_(x, -0.95, { e: 'alegre', look: -0.5, ...SOLTO_O, ...(q > 0 && q < 1 ? passo(t, 10) : {}) });   // (o passo LIGEIRO, 2,2 m/s; os braços soltos: a pose de corrida abria o cotovelo como mão no quadril)
    _partida = { jovem: proj(x, 1.0, -0.95)[0] }; _dirKey = 'corre';
  } else if (t < 40.05) {
    // ——— 21 · "e pergunta pra mãe: 'o que eu peço?'": junto da porta: Herodias (à esquerda) e a filha chegando (à direita); ela PERGUNTA com as palmas para cima ———
    _cena = '21 pergunta'; _foco = ['herodias', 'jovem']; _alt = 0.25; dentro();
    amb('salao');
    const al = [(HD_P[0] + JV_M[0]) / 2 + 0.25, 0.95, (HD_P[1] + JV_M[1]) / 2]; camMove(t, 38.15, 40.05, pos(al, 6, 7.0, 0.3), pos(al, 4, 6.7, 0.3), al, al, 38);
    HD_(...HD_P, { e: 'serenoN', look: 0.5 });
    const q = clamp((t - 38.15) / 0.45), x = lerp(JV_M[0] + 0.4, JV_M[0], q);
    JV_(x, JV_M[1], { e: t < 39.15 ? 'alegre' : fA(39.20, 39.79), look: -0.5, ...reta(SOLTO_O, PERG_J, ease(t, 38.9, 39.3)), ...(q > 0 && q < 1 ? passo(t, 7) : {}) });
    _falam.push('jovem');
  } else if (t < 43.20) {
    // ——— 22 · "e herodias, seca, responde: 'pede a cabeça de joão…'": Herodias de perto, FRIA (nada de sorriso), olhando para a filha (à direita); a câmera chega perto ———
    _cena = '22 seca'; _foco = ['herodias']; _alt = 0.40; _prot = 'herodias'; dentro();
    amb('salaoH');
    closeA(HD_P, 40.05, 43.20, -6, -10, 3.6, 3.2, 1.3, 34, -0.04);
    HD_(...HD_P, { e: TESTE === 'friaCalmo' ? 'calmo' : fRe(42.36, 43.2), look: 0.5, cabeca: 2, ...MAOS_J });
    _falam.push('herodias'); _fria = { k: 'herodias' };
  } else if (t < 44.40) {
    // ——— 23 · "…batista'.": a CELA; João REZA em paz (as mãos juntas, os olhos fechados), a luz da janela no chão ———
    _cena = '23 reza'; _foco = ['joao']; _alt = 0.40; _prot = 'joao'; dentro();
    amb('celaC');
    closeA(JC, 43.20, 44.40, -4, -2, 3.5, 3.4, 1.3, 34, -0.04);
    J_(...JC, { e: 'reverente', look: 0, queixo: 0.25 });   // (reza de olhos fechados e cabeça baixa; as mãos soltas: as mãos juntas no peito encostavam na barba, regra 199)
    correnteJ(); luzJanela(0.8, -1.8);
  } else if (t < 45.95) {
    // ——— 24 · "ela volta apressada e solta:": câmera FIXA e aberta; a jovem volta ANDANDO DEPRESSA para a DIREITA (≥ 1/3 da largura), séria ———
    _cena = '24 volta'; _foco = ['jovem']; _alt = 0.25; dentro();
    amb('salaoW');
    const al = [PAL - 0.4, 1.0, -0.95]; cc(pos(al, 6, 8.8, 0.4), al, 38);
    const q = clamp((t - 44.45) / 1.2), x = lerp(PAL - 1.35, PAL + 0.6, q);
    JV_(x, -0.95, { e: 'sad', look: 0.5, ...(q > 0 && q < 1 ? passo(t, 8.5) : SOLTO_O) });
    _partida = { jovem: proj(x, 1.0, -0.95)[0] }; _dirKey = 'volta';
  } else if (t < 47.78) {
    // ——— 25 · "'quero agora mesmo, num prato,": a jovem de perto, de olhos BAIXOS e as mãos VAZIAS juntas à frente; pede triste (nenhum prato em quadro nenhum) ———
    _cena = '25 quero'; _foco = ['jovem']; _alt = 0.40; _prot = 'jovem'; dentro();
    amb('salaoJ');
    closeA(JV_H, 45.95, 47.78, -10, -8, 3.4, 3.2, 1.25, 34, -0.04);
    JV_(...JV_H, { e: t < 46.1 ? 'sad' : fT(46.14, 47.62), look: 0.45, queixo: 0.25, ...MAOS_J });
    _falam.push('jovem');
  } else if (t < 51.35) {
    // ——— 26 · "…a cabeça de joão batista', e herodes fica profundamente triste,": Herodes de perto: o CHOQUE e, em "profundamente", a TRISTEZA (o rosto desce) ———
    _cena = '26 triste'; _foco = ['herodes']; _alt = 0.40; _prot = 'herodes'; dentro();
    amb('salaoC');
    closeA(HR, 47.78, 51.35, -12, -6, 3.6, 3.15, 1.3, 34, -0.04);
    const ks = ease(t, 50.2, 50.8);
    H_(...HR, { e: t < 50.0 ? 'choque' : 'sad', look: -0.4, queixo: 0.35 * ks, cabeca: -3 * ks });
    _triste = { k: 'herodes', desde: 50.2 };
  } else if (t < 53.05) {
    // ——— 27 · "mas não quer voltar atrás": aberto: Herodes (à direita, triste) VIRA o rosto para os convidados atrás da mesa (à esquerda), que o olham, sérios ———
    _cena = '27 nao volta'; _foco = ['herodes']; _alt = 0.25; dentro();
    amb('salaoW');
    const al = [HR[0] - 0.3, 1.0, HR[1]]; cc(pos(al, -14, 7.6, 0.35), al, 38);   // (Herodes sozinho junto do trono; vira o rosto para os convidados, fora do quadro à esquerda: no 28 eles o olham)   // (de 3/4 pela direita: Herodes perto e os convidados atrás, no mesmo quadro)
    const ko = ease(t, 51.6, 52.0);
    H_(...HR, { e: 'sad', look: lerp(-0.2, -0.6, ko), queixo: 0.3, cabeca: lerp(-1, -5, ko) });
    _olhar = { k: 'herodes', lado: -1, a: 51.55, b: 52.1 };
  } else if (t < 54.95) {
    // ——— 28 · "por causa do juramento e dos convidados.": os CONVIDADOS de perto, atrás da mesa, sérios, olhando para Herodes (à direita) ———
    _cena = '28 convidados'; _foco = ['far1', 'far2', 'merc']; _alt = 0.25; dentro();
    amb('salao');
    const al = [MESA_B.x, 1.15, MESA_B.z - 0.5]; camMove(t, 53.05, 54.95, pos(al, 14, 7.9, 0.6), pos(al, 12, 7.6, 0.6), al, al, 38);
    convidados({ e: 'sad', look: 0.55 });
    _grupo = { nome: 'os convidados', ks: ['far1', 'far2', 'merc'], n: 3 };
  } else if (t < 56.50) {
    // ——— 29 · "ele manda um soldado na prisão,": Herodes (à esquerda, triste) dá a ordem com a palma para cima; o SOLDADO concorda e sai andando para a DIREITA ———
    _cena = '29 manda soldado'; _foco = ['herodes', 's1']; _alt = 0.25; dentro();
    amb('salao');
    const al = [PAL + 3.3, 0.95, HR[1] + 0.4]; cc(pos(al, -6, 8.9, 0.3), al, 38);
    H_(...HR, { e: 'sad', look: 0.5, queixo: 0.3, ...reta(SOLTO_O, PROT_H, ease(t, 55.2, 55.6)) });
    const q = clamp((t - 55.75) / 0.75), x = lerp(PAL + 3.1, PAL + 4.25, q);   // (≥ 1/3 da largura: regra 38)
    P_('s1', x, SOLD_P[1], { e: 'serenoN', look: q > 0 ? 0.5 : -0.5, queixo: 0.25 * Math.sin(Math.PI * clamp((t - 55.4) / 0.4)), ...(q > 0 && q < 1 ? passo(t, 7) : {}) });
    _partida = { s1: proj(x, 1.0, SOLD_P[1])[0] }; _dirKey = 'vai';   // (ele sai do lado de Herodes: PAL+3,0 → +4,15)
  } else if (t < 57.72) {
    // ——— 30 · "joão é decapitado,": a ELIPSE: o CORREDOR da prisão; o soldado passa diante das grades andando para a DIREITA (≥ 1/3 da largura) e não vemos mais nada ———
    _cena = '30 corredor'; _foco = ['s1']; _alt = 0.25; dentro();
    amb('corredor');
    const al = [CRD - 0.7, 1.0, CRD_Z]; cc(pos(al, 0, 7.4, 0.35), al, 38);
    const q = clamp((t - 56.5) / 1.2), x = lerp(CRD - 1.6, CRD + 0.2, q);
    P_('s1', x, CRD_Z, { e: 'serenoN', look: 0.5, ...passo(t, 7) });
    _partida = { s1: proj(x, 1.0, CRD_Z)[0] }; _dirKey = 'vai'; _elipse = true;
  } else if (t < 59.20) {
    // ——— 31 · "a cabeça vem num prato,": a CELA VAZIA: a corrente largada no chão, a argola aberta, a luz da janela no chão; ninguém; a câmera chega devagar ———
    _cena = '31 cela vazia'; _foco = []; _alt = 0; dentro();
    amb('cela');
    const al = [CEL + 0.1, 0.6, -1.4]; camMove(t, 57.72, 59.20, pos(al, -6, 5.2, 0.9), pos(al, -4, 4.8, 0.85), al, al, 38);
    corrente(ARGOLA_C, V3(JC[0] + 0.25, 0.05, JC[1] + 0.45), 2.0, 1);
    luzJanela(1.0, 0.6);
    _elipse = true; _obj = ['corrente vazia', ELOS]; _objMin = 0.10;
  } else if (t < 60.15) {
    // ——— 32 · "passa pra jovem": a jovem de perto, de olhos BAIXOS, as mãos VAZIAS juntas; triste ———
    _cena = '32 jovem'; _foco = ['jovem']; _alt = 0.40; _prot = 'jovem'; dentro();
    amb('salaoJ');
    closeA(JV_H, 59.20, 60.15, 6, 8, 3.3, 3.2, 1.25, 34, -0.04);
    JV_(...JV_H, { e: 'sad', look: 0.0, queixo: 0.4, ...MAOS_J });
  } else if (t < 61.70) {
    // ——— 33 · "e chega na mão da herodias,": Herodias de perto, FRIA, VIRA o rosto para o lado (as mãos vazias juntas; nada nas mãos) ———
    _cena = '33 herodias'; _foco = ['herodias']; _alt = 0.40; _prot = 'herodias'; dentro();
    amb('salaoH');
    closeA(HD_P, 60.15, 61.70, -12, -15, 3.5, 3.3, 1.3, 34, -0.04);
    const kv = ease(t, 60.6, 61.0);
    HD_(...HD_P, { e: TESTE === 'friaCalmo' ? 'calmo' : 'serenoN', look: lerp(0.4, -0.6, kv), cabeca: -4 * kv, ...MAOS_J });
    _fria = { k: 'herodias' };
  } else if (t < 63.65) {
    // ——— 34 · "e depois os discípulos de joão vêm,": o CORREDOR; os dois discípulos chegam andando para a DIREITA (a cela), de cabeça baixa ———
    _cena = '34 discipulos'; _foco = ['d1', 'd3']; _alt = 0.25; dentro();
    amb('corredor');
    const al = [CRD - 0.05, 1.0, CRD_Z]; cc(pos(al, 0, 8.4, 0.35), al, 38);
    for (const [k, i] of [['d1', 0], ['d3', 1]]) { const q = clamp((t - 61.75) / 1.8), x = lerp(CRD - 0.15 - 0.95 * i, CRD + 1.05 - 0.95 * i, q);
      P_(k, x, CRD_Z - 0.3 * i, { e: 'sad', look: 0.4, queixo: 0.3, ...(q > 0 && q < 1 ? passo(t, 6.5, i) : {}) }); }
    _partida = { d1: proj(lerp(CRD - 0.15, CRD + 1.05, clamp((t - 61.75) / 1.8)), 1.0, CRD_Z)[0] }; _dirKey = 'vai';
  } else if (t < 67.35) {
    // ——— 35 · "pegam o corpo e sepultam. e fica esse silêncio pesado no ar,": o TÚMULO ao entardecer, a pedra redonda JÁ fechada, as flores no chão; os dois discípulos
    //      de cabeça baixa (nenhum corpo, nenhuma maca); a câmera se afasta devagar (o silêncio) ———
    _cena = '35 sepultam'; _foco = ['d1', 'd3']; _alt = 0.25;
    amb('tumba');
    const al = [TUM, 1.15, -2.6]; camMove(t, 63.65, 67.35, pos(al, 0, 8.6, 0.6), pos(al, 0, 9.8, 0.75), al, al, 38);
    P_('d1', ...TU_D1, { e: 'sad', queixo: 0.45, look: 0.3 });
    P_('d3', ...TU_D3, { e: 'sad', queixo: 0.45, look: -0.3 });
    _sepulta = true;
  } else {
    // ——— 36 · "tipo quando a injustiça vence na força.": o discípulo de perto, triste, de olhos baixos, diante do túmulo; a luz do entardecer ———
    _cena = '36 injustica'; _foco = ['d1']; _alt = 0.40; _prot = 'd1';
    amb('tumbaC');
    closeA(TU_D1, 67.35, DUR, 40, 36, 3.5, 3.3, 1.3, 34, -0.04);   // (de 3/4 pela direita: a pedra redonda fica ao LADO, nunca atrás da cabeça como auréola)
    P_('d1', ...TU_D1, { e: 'sad', queixo: 0.45, look: 0.3 });
    _sepulta = true;
  }
