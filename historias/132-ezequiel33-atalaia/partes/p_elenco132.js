// ——— [110] ELENCO: JESUS (o visual de 087/099/105), a CANANEIA (o manto PÚRPURA de Tiro, véu laranja, cílios: estrangeira e mãe), a FILHA (menina de túnica amarela,
//     cabelo comprido; acamada no catre 2D e, curada, de pé na porta), e os DOIS DISCÍPULOS (d1 de azul com barba curta; d4 de ferrugem, sem barba).
//     Os cartões de 105/107 ficam definidos (a auditoria herdada os conhece) e nunca aparecem ———
const ELENCO = {
  // [132] EZEQUIEL (o visual de 004-ezequiel: manto verde-azulado com a barra dourada, o CAPUZ verde-escuro e a barba castanha) e o ÍMPIO (o homem do "caminho mau":
  //   túnica parda escura, faixa escura, barba curta; nunca encosta em ninguém, nada de raiva nem de morte na tela)
  ezequiel: { pele: '#d9a87e', manto: '#3f7a6a', barra: '#e6c46a', faixa: '#7a2e2a', capuz: '#285a64', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  impio: { pele: '#dcaa80', manto: '#6a5644', faixa: '#2a2018', cabelo: '#6a4628', estilo: 'curto', barba: '#6a4628' },   // [revisão v133] a pele na MESMA faixa do Ezequiel e do povo (nada de 'o mais escuro é o mau'); o ímpio se marca pela roupa parda sem barra, a postura abatida e a direção
  // [127] JEREMIAS (o mesmo visual de 079-jeremias, aprovado: jovem, sem barba, cabelo curto escuro, túnica FERRUGEM com a barra clara e a faixa marrom)
  jeremias: { pele: '#d6a47a', manto: '#b4582e', barra: '#f2dca4', faixa: '#4a2e1c', cabelo: '#2e1e14', estilo: 'curto' },
  // [115] o PASTOR da parábola (túnica marrom, faixa clara, barba CURTA: a mão nos pés da ovelha fica longe dela, regra 199), os FARISEUS/ESCRIBAS (turbante, manto
  //   escuro com barra dourada), os PUBLICANOS e a "gente julgada" (roupas simples) e os VIZINHOS do pastor (a festa)
  pastor: { pele: '#c99a72', manto: '#8a6236', faixa: '#efe0b8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  far1: { pele: '#d9a87e', manto: '#2e4a86', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#f2ead8', turbante2: '#2e4a86' },
  far2: { pele: '#c99a72', manto: '#6a2a5a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#2a1d16', estilo: 'curto', barba: '#d8d4cc', turbante: '#f2ead8', turbante2: '#6a2a5a', rugas: true },
  far3: { pele: '#e2b48c', manto: '#2f6a5a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#f2ead8', turbante2: '#2f6a5a' },
  pub1: { pele: '#d0a07a', manto: '#c8843a', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto' },
  pub2: { pele: '#b98a62', manto: '#7a8a3a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  mul1: { pele: '#c99a72', manto: '#c0504a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  viz1: { pele: '#d0a07a', manto: '#3d6fa6', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', capuz: '#e6d6b4', cilios: true },
  viz2: { pele: '#b98a62', manto: '#c86a2a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  viz3: { pele: '#e2b48c', manto: '#8a4a8a', faixa: '#efe0b8', cabelo: '#6a3a1a', estilo: 'curto' },
  // [122] SOBNA (o administrador do palácio: turbante, barba curta, túnica verde-azulada e faixa escura; o MANTO DO CARGO vinho e dourado é o pano 3D de 069, por cima),
  //   ELIACIM (o servo: jovem, sem barba, túnica AZUL simples e faixa clara — a chave dourada e o manto vinho se destacam dela, regra 55), HILQUIAS (o pai, idoso, barba branca
  //   CURTA: mão nenhuma perto dela, regra 199), a ESPOSA e o FILHO de Eliacim (a família), dois CORTESÃOS do palácio e o POVO de Jerusalém (tons de pele e roupas variados)
  sobna: { pele: '#d9a87e', manto: '#2f6a62', faixa: '#20302c', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f2ead8', turbante2: '#2f6a62' },
  eliacim: { pele: '#b98a62', manto: '#4a6ea8', faixa: '#efe0b8', cabelo: '#1e1612', estilo: 'curto' },
  hilquias: { pele: '#b98a62', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  esposa: { pele: '#c99a72', manto: '#c0604a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8d0a0', cilios: true },
  filho: { pele: '#b98a62', manto: '#e2b84a', faixa: '#7a4a2a', cabelo: '#1e1612', estilo: 'curto' },
  cort1: { pele: '#e2b48c', manto: '#6a5a9a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  cort2: { pele: '#8a5a3e', manto: '#b8642e', faixa: '#f2e6c8', cabelo: '#141018', estilo: 'curto', turbante: '#f2ead8', turbante2: '#b8642e' },
  pv1: { pele: '#d0a07a', manto: '#3d8a6a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e6d6b4', cilios: true },
  pv2: { pele: '#c99a72', manto: '#a8483a', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  pv3: { pele: '#e2b48c', manto: '#d8a03a', faixa: '#5a3420', cabelo: '#6a3a1a', estilo: 'curto' },
  pv4: { pele: '#9a6a48', manto: '#5a7a3a', faixa: '#efe0b8', cabelo: '#1e1612', estilo: 'longo', capuz: '#c86a4a', cilios: true },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  cana: { pele: '#c08a62', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8823a', cilios: true },
  filha: { pele: '#c08a62', manto: '#f2d68a', faixa: '#7a2f78', cabelo: '#1e1612', estilo: 'longo', cilios: true },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d4: { pele: '#b98a62', manto: '#b8642e', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto' },
  homem: { pele: '#c99a72', manto: '#2f8a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vend: { pele: '#b98a62', manto: '#5a3e96', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', turbante: '#f2ead8', turbante2: '#5a3e96' },
  merc: { pele: '#e2b48c', manto: '#8a3a6a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  centuriao: { pele: '#d9a47a', manto: '#b8402e', barra: '#e8c050', faixa: '#5a3420', capa: '#7a1e2a', capacete: '#d8b048', penacho: '#c0302a', cabelo: '#2a1d16', estilo: 'curto' },
  servo: { pele: '#c99a72', manto: '#e6d8b8', faixa: '#8a6a40', cabelo: '#2a1d16', estilo: 'curto' },
  s1: { pele: '#e2b48c', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#3a2418', estilo: 'curto' },
  s2: { pele: '#b98a62', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#1e1612', estilo: 'curto' },
  anc1: { pele: '#d9a87e', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  anc2: { pele: '#c99a72', manto: '#4a7a6a', faixa: '#e8d8b0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  am1: { pele: '#d0a07a', manto: '#3d6fa6', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto' },
  am2: { pele: '#b98a62', manto: '#c8843a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d5: { pele: '#d0a07a', manto: '#2e4a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  velho: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  a1: { pele: '#c99a72', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  a2: { pele: '#8a5a3e', manto: '#d8862a', faixa: '#3a2a6a', cabelo: '#141018', estilo: 'curto', barba: '#141018', turbante: '#f2ead8', turbante2: '#c8402a' },
  a3: { pele: '#e2b48c', manto: '#c83a6a', faixa: '#f2c230', cabelo: '#6a3a1a', estilo: 'curto' },
};
const DISC = [];
const HD = { ezequiel: 2.4, impio: 2.4, jeremias: 2.4, sobna: 2.4, eliacim: 2.4, hilquias: 2.0, esposa: 1.6, filho: 1.6, cort1: 2.0, cort2: 2.0, pv1: 1.6, pv2: 1.6, pv3: 1.6, pv4: 1.6, pastor: 2.4, pub1: 2.0, far1: 2.0, far2: 2.0, far3: 1.6, pub2: 1.6, mul1: 1.6, viz1: 1.6, viz2: 1.6, viz3: 1.6, jesus: 2.4, cana: 2.4, filha: 2.0, d1: 2.0, d4: 2.0, isaias: 1.6, homem: 1.6, vend: 1.6, d3: 1.6, d5: 1.6, a1: 1.6 };
