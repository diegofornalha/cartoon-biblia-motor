// lib/timeline.js — o tempo da história vem do JSON de tempos por palavra ({ title, timestamps: [{ word, start, end }] }), nunca digitado à mão.
//   const TL = await tempos('./NNN_slug_timestamps.json');
//   TL.DUR                 = fim da última palavra + 0,8 s (o respiro do render.sh)
//   TL.palavra('libertou') = início da 1ª "libertou"; TL.palavra('de', 3) = início do 3º "de"; TL.fim(…) = o fim dela
//   TL.chaves([...])       = as palavras-chave (ninguém pisca de início − 0,3 s até fim + 0,3 s: regras 66/122)
//   TL.planos([...])       = a tabela de planos (substitui a cadeia de if/else): devolve a função que desenha o quadro t
import { S } from './estado.js';

// a palavra comparada sem acento, sem pontuação e em minúsculas ("Espírito," → "espirito")
export const norm = w => String(w).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');

export async function tempos(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`timeline: não consegui ler ${url} (${r.status})`);
  return linhaDoTempo(await r.json());
}

export function linhaDoTempo(j) {
  const lista = Array.isArray(j) ? j : j.timestamps || j.words;
  if (!Array.isArray(lista) || !lista.length) throw new Error('timeline: o JSON não tem a lista timestamps [{ word, start, end }]');
  const P = lista.map((w, i) => ({ i, word: w.word, n: norm(w.word), a: +w.start, b: +w.end }));
  for (const p of P) if (!(p.b >= p.a)) throw new Error(`timeline: palavra ${p.i} ("${p.word}") com fim antes do início`);
  const DUR = Math.round((P[P.length - 1].b + 0.8) * 1000) / 1000;

  // acha a n-ésima ocorrência de x (texto) — ou a palavra de índice x (número inteiro)
  function achar(x, n = 1) {
    if (Array.isArray(x)) [x, n] = x;
    if (typeof x === 'number') { const p = P[x]; if (!p) throw new Error(`timeline: não há palavra de índice ${x}`); return p; }
    const alvo = norm(x); let c = 0;
    for (const p of P) if (p.n === alvo && ++c === n) return p;
    throw new Error(`timeline: a palavra "${x}" (${n}ª ocorrência) não está no JSON de tempos`);
  }
  const palavra = (x, n) => achar(x, n).a;
  const fim = (x, n) => achar(x, n).b;
  // a palavra mais perto de um tempo (para converter tempos antigos, digitados à mão)
  const perto = t => P.reduce((m, p) => Math.abs(p.a - t) < Math.abs(m.a - t) ? p : m, P[0]);

  // chaves: cada item é 'palavra', ['palavra', n] ou um tempo (número com fração: a palavra que começa mais perto dele)
  function chaves(itens) {
    S.chaves = itens.map(x => { const p = typeof x === 'number' && !Number.isInteger(x) ? perto(x) : achar(x); return [p.a - 0.3, p.b + 0.3]; });
    return S.chaves;
  }

  // planos: [{ ate, cena, foco, alt, fn }] em ordem. ate = fim do plano (segundos, 'palavra' ou ['palavra', n]: o início dela); o último pode ficar sem ate.
  // A cada quadro preenche S.plano = { a, b, i }, S.cena, S.foco, S.alt e chama fn(t, plano). O fn pode mudar S.* (ex.: S.alt por trecho).
  function planos(tab) {
    const fins = tab.map((p, i) => p.ate === undefined ? (i === tab.length - 1 ? Infinity : NaN) : typeof p.ate === 'number' ? p.ate : palavra(p.ate));
    fins.forEach((b, i) => { if (Number.isNaN(b)) throw new Error(`planos: o plano ${i} ("${tab[i].cena}") não tem ate`); if (i && b <= fins[i - 1]) throw new Error(`planos: o plano ${i} ("${tab[i].cena}") termina antes do anterior`); });
    const desenha = t => {
      let i = fins.findIndex(b => t < b); if (i < 0) i = tab.length - 1;
      const p = tab[i], a = i ? fins[i - 1] : 0, b = Math.min(fins[i], DUR);
      S.plano = { a, b, i }; S.cena = p.cena; S.foco = p.foco ? [...p.foco] : []; S.alt = p.alt ?? 0;
      p.fn(t, S.plano);
    };
    desenha.lista = tab.map((p, i) => ({ cena: p.cena, a: i ? fins[i - 1] : 0, b: Math.min(fins[i], DUR) }));
    return desenha;
  }
  return { DUR, palavras: P, palavra, fim, perto, chaves, planos, titulo: j.title || '' };
}
