// [125 · regras 15/99/111] TABELA DE LUMINÂNCIA casada desde o início: o DESERTO de dia (a rua de 110/115: o céu azul com o horizonte azul-claro, regra 67), o HOREB
//   um pouco mais baixo (a rocha escura atrás da sarça dá o contraste do fogo: regra 42), e a VISÃO no dourado da moldura (o 'parab' de 115). Ajustada no render (med.mjs).
Object.assign(AMB, {
  deserto: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.3, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  desertoC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.5, kc: '#fff0d4', ki: 1.2, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  horeb: { top: '#3a78c8', hor: '#cadcea', hs: '#fff0dc', hg: '#6a5a48', hi: 1.15, kc: '#ffe8c8', ki: 0.95, luz: '#fff2e4', fog: '#e0d2bc', nuv: '#ffffff' },
  visao: { top: '#b88a4a', hor: '#e6cc98', hs: '#ffecc8', hg: '#7a6a40', hi: 1.0, kc: '#ffe0a0', ki: 0.82, luz: '#fff2dc', fog: '#e2cc9e', nuv: '#fff4e0' },
  visaoC: { top: '#b88a4a', hor: '#e6cc98', hs: '#ffecc8', hg: '#7a6a40', hi: 1.15, kc: '#ffe0a0', ki: 0.92, luz: '#fff2dc', fog: '#e2cc9e', nuv: '#fff4e0' },
  horebI: { top: '#3a78c8', hor: '#cadcea', hs: '#fff0dc', hg: '#6a5a48', hi: 0.95, kc: '#ffe8c8', ki: 0.8, luz: '#fff2e4', fog: '#e0d2bc', nuv: '#ffffff' },
  horebC: { top: '#3a78c8', hor: '#cadcea', hs: '#fff0dc', hg: '#6a5a48', hi: 1.45, kc: '#ffe8c8', ki: 1.2, luz: '#fff2e4', fog: '#e0d2bc', nuv: '#ffffff' },
});
