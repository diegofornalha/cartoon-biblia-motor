// lib/estado.js — o ESTADO do quadro, num objeto só (S), no lugar das variáveis globais soltas de cada história (_cena, _foco, _alt…).
// A cena escreve nele (o plano, quem está no foco, o que se passa de mão em mão…); a auditoria e a biblioteca leem dele.
// reiniciaEstado() zera tudo no começo de cada quadro (render(t) chama sozinho, pelo contrato de audit-page.js).

const busca = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams('');

export const S = {
  t: 0,                    // o tempo do quadro
  teste: busca.get('teste') || '',   // caso que PRECISA falhar na auditoria (?teste=…)
  plano: null,             // { a, b, i } do plano atual (planos() de timeline.js preenche)
  cena: '', foco: [], alt: 0, ora: false, prot: null, cima: [], obj: null, objMin: 0,
  pose: {}, maos: {}, esc: {}, dir: {},
  parts: [], falaErr: [], fome: [], fios: [], chegadas: [], gotasReg: [], segura: [], juntas: {},
  porta: null, transf: null, abraco: null, carinho: [], toques: [], dar: null, eira: null, aponta: null, partida: null,
  camSpec: null, camKey: '', alvo: null,
  perdao: null, fora: true, inteiros: [], lava: null, jatoMaos: null,
  pega: null, faces: [], dirKey: null, falam: [], naoOk: null, serio: false, insert: false, ombro: null,
  tenazSo: false, semBrilho: false, aberto: false,
  // memória entre quadros (auditoria de saltos): não é zerada a cada quadro
  darAnt: null, cotAnt: null, gotaPrev: {}, gotaCur: {}, gotaT: -1, quadAnt: null, juntAnt: null, pegaAnt: null, pegou: false, dirIni: {}, brHist: [],
  chaves: [],              // janelas [a, b] das palavras-chave (expr.pertoChave)
  resets: [],              // funções que cada módulo registra para limpar o que é dele a cada quadro
};

export const aoReiniciar = f => { S.resets.push(f); };

export function reiniciaEstado(t) {
  S.t = t;
  for (const k in S.pose) delete S.pose[k];
  for (const k in S.maos) delete S.maos[k];
  for (const k in S.esc) delete S.esc[k];
  S.cena = ''; S.foco = []; S.alt = 0; S.ora = false; S.prot = null; S.cima = []; S.obj = null; S.objMin = 0; S.parts = []; S.falaErr = []; S.fome = [];
  S.porta = null; S.transf = null; S.abraco = null; S.carinho = []; S.toques = []; S.dar = null; S.eira = null; S.fios = []; S.aponta = null; S.partida = null;
  S.juntas = {}; S.chegadas = []; S.gotasReg = []; S.perdao = null; S.fora = true; S.inteiros = []; S.lava = null; S.jatoMaos = null;
  S.pega = null; S.faces = []; S.dirKey = null; S.falam = []; S.naoOk = null; S.serio = false; S.insert = false; S.ombro = null; S.segura = [];
  for (const f of S.resets) f(t);
}
