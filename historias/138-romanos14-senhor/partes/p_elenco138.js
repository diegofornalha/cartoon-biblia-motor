// [128] o POBRE com a juta mais ESCURA ('#76604a', era '#a48a62'): o pão partilhado (lum ~155) precisa de ≥ 40 de diferença da roupa de quem o recebe (regra 55)
// ——— [108] ELENCO: PAULO (o manto vinho de 071/076/103), o FIEL (o de 098/103: túnica azul-acinzentada, barba curta), a VIZINHA idosa e o MOÇO (de 098: a "galera" de Roma
//     com o fiel), o POBRE de roupa simples REMENDADA ("nudez": D.saco, a juta com remendos de 018) e os dois ANJOS (silhuetas de luz, sem rosto e sem orelhas, de 099/104) ———
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  fiel: { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinha: { pele: '#c8946c', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#9a9488', estilo: 'longo', capuz: '#e2d4b4', rugas: true },
  moco: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', turbante: '#e8dcc0' },
  pobre: { pele: '#c8946c', manto: '#76604a', faixa: '#6a5034', cabelo: '#8a8478', estilo: 'curto', barba: '#a8a294', rugas: true, saco: true },
  // [118] o POVO de Paulo: dois figurantes comuns na mesma família de traço e roupa (o ANCIÃO de cabelo e barba grisalhos, SEM capuz: com capuz castanho, cinza ou creme a borda do feixe na linha dos ombros saía MARROM, CINZA ou CARAMELO; sem ele o rosto se acende como o do fiel — o desenho do pobre de 108 sem a juta
  //   remendada — e a MULHER de véu, o desenho da vizinha de 098/108 mais moça e sem rugas); nenhum adereço religioso ou étnico (nada de estereótipo)
  povo1: { pele: '#c08a62', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80' },
  povo2: { pele: '#a87250', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8c8e0' },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },   // [rev 1] o anjo aprovado de 092 (luz branca, contorno dourado) + asas de pena
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  // [138] os novos da história, TODOS com o desenho do cartão já aprovado (drawRobed, só a paleta: nenhum recurso novo, regra 191): o homem SOZINHO (o 'homem' de 104), a CRIANÇA
  //   (o 'filho' de 104, escala 0,72 como as crianças de 120/124) e JESUS (o de 104/129: túnica clara, faixa terracota)
  sozinho: { pele: '#d0a07a', manto: '#3d8a7a', faixa: '#f0dcb0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  crianca: { pele: '#d9a87e', manto: '#e2a040', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
};
const DISC = [];
const HD = { paulo: 2.4, fiel: 2.4, vizinha: 2.0, moco: 2.0, pobre: 2.0, povo1: 2.4, povo2: 2.0, anjo1: 1.4, anjo2: 1.4, sozinho: 2.4, crianca: 2.0, jesus: 2.4 };
// [regras 109/120] as quinas verticais das casas da rua de Roma (a praça de 099) e as TORRES da muralha entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, ...MURALHA_A, [PORTA_J[0], PORTA_J[1] + 0.03, 0.9, 2.1, 0.05]];   // [rev 1] + o BATENTE da porta da rua de Roma (o vão escuro: aresta vertical, regra 109)
