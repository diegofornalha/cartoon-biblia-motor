// ——— [136] ELENCO: JESUS (o visual de 087/099/105/119/124/129), MATEUS (o cobrador de impostos: manto azul-petróleo, faixa ocre, cabelo e barba curtos), PEDRO e d3
//     (os discípulos de 124/129, os mesmos cartões), os dois FARISEUS (fa1 fala; fa2 acompanha: túnica escura comprida, turbante claro listrado, barba — elenco SIMPLES,
//     nada de caricatura: o rosto é o de todos, só a expressão de desconfiança 'confuso'), e os três que chegam à mesa: dois COBRADORES (c1, c2) e um "malvisto" (m1),
//     figurantes simples (as cores e os cabelos do resto do elenco). Os cartões de 105/107/110/119 ficam definidos (a auditoria herdada os conhece) e nunca aparecem ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },   // [124] o Pedro de 035/044/077/111 (27 histórias)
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
  mateus: { pele: '#d9a87e', manto: '#2f7d8c', faixa: '#e8c070', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  fa1: { pele: '#d9a47a', manto: '#3a4a8a', barra: '#e8d8b0', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#6b4a2e', turbante: '#f2ead8', turbante2: '#3a4a8a' },
  fa2: { pele: '#c99a72', manto: '#6a3a5a', barra: '#e8dcc0', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#d8d4cc', turbante: '#ece4d4', turbante2: '#6a3a5a', rugas: true },
  c1: { pele: '#c99a72', manto: '#b0583a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  c2: { pele: '#e2b48c', manto: '#a86a8a', faixa: '#3a2a1a', cabelo: '#6a3a1a', estilo: 'curto' },
  m1: { pele: '#c99a72', manto: '#5a6a7a', faixa: '#c8a060', cabelo: '#3a2a20', estilo: 'curto', barba: '#3a2a20' },   // [136 rev] o "malvisto" com a pele do resto do elenco (a cor da pele nunca marca quem é estigmatizado)
};
const DISC = [];
const HD = { jesus: 2.4, mateus: 2.4, pedro: 2.0, d3: 2.0, fa1: 2.0, fa2: 1.6, c1: 1.6, c2: 1.6, m1: 1.6, merc: 1.2, cana: 1.2, filha: 1.2, d1: 1.2, isaias: 1.2, homem: 1.2, vend: 1.2, d5: 1.2, a1: 1.2 };   // [136] os nove da história em alta
