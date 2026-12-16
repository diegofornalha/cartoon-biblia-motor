// ——— [104] ELENCO: JESUS (o visual de 087/099) e três DISCÍPULOS (de 099), o LAVRADOR do tesouro, o COMPRADOR, o DONO do campo (de 099), o NEGOCIANTE (turbante, manto
//     vinho com faixa dourada), o VENDEDOR de pérolas, dois PESCADORES, os dois ANJOS (silhuetas de luz, sem rosto e sem orelhas) e o PAI de família (grisalho) com o FILHO ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  homem: { pele: '#d0a07a', manto: '#3d8a7a', faixa: '#f0dcb0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  comprador: { pele: '#b98a62', manto: '#8a5a9a', faixa: '#e8d8b0', cabelo: '#1e1612', estilo: 'curto' },
  dono: { pele: '#c8905e', manto: '#8a6a3a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  negociante: { pele: '#c99a72', manto: '#8a2a4a', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f2ead8', turbante2: '#2a6ab0' },
  vendedor: { pele: '#d9a87e', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'curto' },
  p1: { pele: '#c8905e', manto: '#7a4a7a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  p2: { pele: '#d0a07a', manto: '#2a3a6a', faixa: '#e8dcc0', cabelo: '#4a2c1a', estilo: 'curto' },
  pai: { pele: '#d9a87e', manto: '#4a6a2e', faixa: '#f2e6c8', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  filho: { pele: '#d9a87e', manto: '#e2a040', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  anjo1: { luz: true, luzHalo: false, manto: '#fff6dc' },
  anjo2: { luz: true, luzHalo: false, manto: '#fff6dc' },
};
const DISC = ['d1', 'd2', 'd3'];
const HD = { jesus: 2.4, homem: 2.4, negociante: 2.2, pai: 2.2, d1: 2.0, d2: 2.0, d3: 2.0, dono: 2.0, vendedor: 1.8, comprador: 1.8, p1: 1.8, p2: 1.8, filho: 1.8, anjo1: 1.4, anjo2: 1.4 };
// [regras 109/120] as quinas verticais de TODAS as casas que aparecem ao ar livre (praça, casa do dono, celeiro, mercado) entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, [CASA_J[0], CASA_J[1], CASA_J[2], CASA_J[3], CASA_J[4]], [CD[0], CD[1], 4.4, 2.9, 3.6], [CB[0], CB[1], 6.0, 3.0, 4.4], ...MERC_CASAS];
