// ——— [130] ELENCO: JESUS (o visual de 087/099/105/119/124), os DOIS DISCÍPULOS de 119/124 (d3 de verde com barba; d4 de ferrugem, sem barba), os NOVE LEPROSOS
//     (lp1…lp9: túnicas lisas cinza e bege, faixa parda, e o PANO CINZA sobre a cabeça e os ombros = o capuz do toon2, nada de ferida, mancha ou marca na pele)
//     e o SAMARITANO (sam: o figurino de 024-bom-samaritano, túnica VERDE com barra dourada e faixa vermelha; com o pano cinza enquanto doente e, curado, o
//     TURBANTE laranja de 024 aparece quando o pano cai: o figurino distinto se lê do começo ao fim). Os cartões de 105/107/110/119 ficam definidos
//     (a auditoria herdada os conhece) e nunca aparecem ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  // [130] os LEPROSOS: túnica lisa cinza/bege, sem barra; o pano cinza (capuz) é posto e tirado pelo render (panoNaCabeca: função só do tempo)
  lp1: { pele: '#d9a87e', manto: '#b9ae99', faixa: '#7a6e5c', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  lp2: { pele: '#b98a62', manto: '#a39d92', faixa: '#6e665a', cabelo: '#1e1612', estilo: 'curto' },
  lp3: { pele: '#c99a72', manto: '#c4b79c', faixa: '#7e705a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  lp4: { pele: '#e2b48c', manto: '#9e978a', faixa: '#6a6252', cabelo: '#6a4a30', estilo: 'curto' },
  lp5: { pele: '#a87a56', manto: '#bcb3a2', faixa: '#746a58', cabelo: '#141018', estilo: 'curto', barba: '#141018' },
  lp6: { pele: '#d0a07a', manto: '#aaa293', faixa: '#6e6656', cabelo: '#ece8e0', estilo: 'curto', barba: '#ece8e0' },
  lp7: { pele: '#c08a62', manto: '#c9bea6', faixa: '#7a6c56', cabelo: '#2a1d16', estilo: 'curto' },
  lp8: { pele: '#d9a87e', manto: '#a8a090', faixa: '#6a6050', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  lp9: { pele: '#b07a50', manto: '#b5aa94', faixa: '#76695a', cabelo: '#1e1612', estilo: 'curto' },
  sam: { pele: '#b07a50', manto: '#2a8a6a', barra: '#f2c230', faixa: '#c0402a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },   // [024] o samaritano (túnica verde, barra dourada, faixa vermelha)
  cana: { pele: '#c08a62', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8823a', cilios: true },
  filha: { pele: '#c08a62', manto: '#f2d68a', faixa: '#7a2f78', cabelo: '#1e1612', estilo: 'longo', cilios: true },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d4: { pele: '#b98a62', manto: '#b8642e', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },   // (o d4 de 119/124)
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
const LEP = ['lp1', 'lp2', 'lp3', 'lp4', 'lp5', 'lp6', 'lp7', 'lp8', 'lp9', 'sam'];   // os DEZ
const NOVE = LEP.filter(k => k !== 'sam');
const PANO_COR = { lp1: '#7e8792', lp2: '#737c88', lp3: '#86909a', lp4: '#7a8390', lp5: '#808996', lp6: '#6f7884', lp7: '#848e98', lp8: '#78818c', lp9: '#828b96', sam: '#7c8590' };   // o PANO cinza de cada um
const TURB_SAM = ['#e8902a', '#c0402a'];   // [024] o turbante laranja do samaritano (aparece quando o pano cai)
const HD = { jesus: 2.4, sam: 2.4, d3: 2.0, d4: 2.0, lp1: 1.6, lp2: 1.6, lp4: 1.6, lp5: 1.6, lp7: 1.6, cana: 1.2, filha: 1.2, d1: 1.2, isaias: 1.2, homem: 1.2, vend: 1.2, d5: 1.2, a1: 1.2 };
