// node --test tests/ — testes da lib/ que não precisam de navegador (math, braços, tempos, piscada) e da forma dos módulos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { clamp, sm, ease, lerp, rnd, blinkAt, pulso } from '../lib/math.js';
import { bracoPos, ik, ikRamo, ramoDe, reta, gesto, conchaDe, SOLTO_O, OMBRO } from '../lib/arms.js';
import { linhaDoTempo, norm } from '../lib/timeline.js';
import { S, reiniciaEstado, aoReiniciar } from '../lib/estado.js';
import { B, troca, pertoChave, inicioPlano, fala } from '../lib/expr.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const JSON081 = JSON.parse(fs.readFileSync(path.join(RAIZ, 'exemplos/081-galatas5/078_galatas-5-liberdade-espirito_timestamps.json'), 'utf8'));

test('math: curvas e sorteio fixo', () => {
  assert.equal(clamp(2), 1); assert.equal(clamp(-1), 0); assert.equal(sm(0.5), 0.5);
  assert.equal(ease(1, 0, 2), 0.5); assert.equal(lerp(2, 4, 0.25), 2.5);
  assert.equal(rnd(3), rnd(3)); assert.ok(rnd(3) >= 0 && rnd(3) < 1);
  assert.equal(pulso(1, 2), 0); assert.ok(Math.abs(pulso(2.3, 2, 0.6) - 1) < 1e-9);
  assert.equal(typeof blinkAt(1.0, 7), 'boolean');
});

test('braços: o ik leva a mão ao alvo e o ramo escolhido se mantém', () => {
  for (const [sd, u, v] of [[1, 450, 560], [-1, 150, 560], [1, 330, 505]]) {
    for (const r of [1, -1]) {
      const p = { ...SOLTO_O, ...ikRamo(sd, u, v, r) }, m = bracoPos(p, sd).mao;
      assert.ok(Math.hypot(m[0] - u, m[1] - v) < 1e-6, `mão em ${m} ≠ ${u},${v}`);
      assert.equal(ramoDe(p, sd), r);
    }
  }
  const p = { ...SOLTO_O, ...ik(1, 470, 575) }; assert.ok(Math.hypot(...bracoPos(p, 1).mao.map((x, i) => x - [470, 575][i])) < 1e-6);
  assert.equal(OMBRO['1'], 386);
});

test('braços: reta() anda em linha reta e o cotovelo não troca de lado (regra 48)', () => {
  const A = SOLTO_O, Bp = { ...SOLTO_O, ...ikRamo(1, 500, 560, -1) };
  const a = bracoPos(A, 1).mao, b = bracoPos(Bp, 1).mao, meio = bracoPos(reta(A, Bp, 0.5), 1).mao;
  assert.ok(Math.hypot(meio[0] - (a[0] + b[0]) / 2, meio[1] - (a[1] + b[1]) / 2) < 1e-6);
  const lados = new Set(); for (let k = 0; k <= 1; k += 0.05) { const q = bracoPos(reta(A, Bp, k), 1), ux = q.mao[0] - q.sh[0], uy = q.mao[1] - q.sh[1];
    const cr = ux * (q.cot[1] - q.sh[1]) - uy * (q.cot[0] - q.sh[0]); if (Math.abs(cr) > 30 * Math.hypot(ux, uy)) lados.add(Math.sign(cr)); }
  assert.ok(lados.size <= 1);
  assert.deepEqual(conchaDe(SOLTO_O, 0), { ...SOLTO_O });
  assert.equal(gesto(Bp, 1).armR, gesto(Bp, 1).armR);
});

test('timeline: DUR, palavra(), fim(), planos() e erros claros', () => {
  const T = linhaDoTempo(JSON081);
  assert.equal(T.DUR, Math.round((JSON081.timestamps.at(-1).end + 0.8) * 1000) / 1000);
  assert.equal(T.palavra('libertou'), 4.241); assert.ok(T.fim('libertou') > T.palavra('libertou'));
  assert.equal(norm('Espírito,'), 'espirito'); assert.equal(T.palavra('ESPÍRITO'), T.palavra('espirito'));
  assert.throws(() => T.palavra('dinossauro'), /não está no JSON/);
  const vistos = []; const d = T.planos([{ ate: 'libertou', cena: 'a', foco: ['x'], alt: 0.4, fn: t => vistos.push(['a', t]) }, { cena: 'b', fn: t => vistos.push(['b', t]) }]);
  d(1); assert.equal(S.cena, 'a'); assert.deepEqual(S.foco, ['x']); assert.equal(S.alt, 0.4); assert.deepEqual(S.plano, { a: 0, b: 4.241, i: 0 });
  d(10); assert.equal(S.cena, 'b'); assert.equal(S.alt, 0); assert.equal(S.plano.a, 4.241);
  assert.deepEqual(d.lista.map(p => p.cena), ['a', 'b']);
  assert.throws(() => T.planos([{ ate: 5, cena: 'a', fn() {} }, { ate: 3, cena: 'b', fn() {} }, { cena: 'c', fn() {} }]), /termina antes/);
});

test('piscada: nunca de início − 0,3 até fim + 0,3 de uma palavra-chave nem nos 0,2 s depois do corte (regras 66/122/172)', () => {
  const T = linhaDoTempo(JSON081), p = T.palavras.find(q => q.n === 'libertou');
  T.chaves(['libertou']);
  assert.ok(pertoChave(p.a - 0.29)); assert.ok(pertoChave(p.b + 0.29)); assert.ok(!pertoChave(p.b + 0.35));
  S.plano = { a: 10, b: 12, i: 3 }; assert.ok(inicioPlano(10.1)); assert.ok(!inicioPlano(10.25));
  for (let t = p.a - 0.3; t <= p.b + 0.3; t += 1 / 30) for (let s = 0; s < 40; s++) assert.equal(B(t, s), false);
  for (let t = 10; t < 10.2; t += 1 / 30) for (let s = 0; s < 40; s++) assert.equal(B(t, s), false);
  assert.equal(troca(10.05, 10.05, 'sad', 'alegre').blink, false);   // a troca no começo do plano não pisca
  T.chaves([4.24]);   // tempo antigo, digitado à mão → a palavra que começa mais perto
  assert.deepEqual(S.chaves, [[p.a - 0.3, p.b + 0.3]]);
});

test('fala(): olhos diferentes entre A e B viram erro na auditoria (regra 11)', () => {
  S.falaErr = []; fala(1, 0, 2, 'falaCalmo', 'calmo'); assert.equal(S.falaErr.length, 0);
  fala(1, 0, 2, 'falaCalmo', 'alegre'); assert.equal(S.falaErr.length, 1);
});

test('estado: reiniciaEstado zera o quadro e chama os resets dos módulos', () => {
  let n = 0; aoReiniciar(() => n++);
  S.cena = 'x'; S.foco = ['a']; S.pose.a = {}; S.segura.push(1);
  reiniciaEstado(3.5);
  assert.equal(S.t, 3.5); assert.equal(S.cena, ''); assert.deepEqual(S.foco, []); assert.deepEqual(S.pose, {}); assert.deepEqual(S.segura, []); assert.equal(n, 1);
});

test('módulos: todo nome importado existe no módulo de origem (lib/ e exemplos/)', () => {
  const arqs = [...fs.readdirSync(path.join(RAIZ, 'lib')).filter(f => f.endsWith('.js')).map(f => path.join(RAIZ, 'lib', f)),
    ...fs.readdirSync(path.join(RAIZ, 'exemplos')).map(d => path.join(RAIZ, 'exemplos', d, 'cena.js')).filter(f => fs.existsSync(f))];
  const exportsDe = f => { const t = fs.readFileSync(f, 'utf8'), ex = new Set();
    for (const m of t.matchAll(/^export (?:const|let|function|class|async function) (\w+)/gm)) ex.add(m[1]);
    for (const m of t.matchAll(/^export (?:const|let) (.*)$/gm)) for (const n of m[1].matchAll(/(?:^|,\s*)(\w+) =/g)) ex.add(n[1]);
    for (const m of t.matchAll(/^export \{([^}]*)\}/gm)) m[1].split(',').forEach(x => ex.add(x.trim()));
    return ex; };
  const faltam = [];
  for (const f of arqs) for (const m of fs.readFileSync(f, 'utf8').matchAll(/import \{([^}]*)\} from '([^']+)'/g)) {
    if (m[2].includes('vendor')) continue; const alvo = path.resolve(path.dirname(f), m[2]), ex = exportsDe(alvo);
    for (const n of m[1].split(',').map(x => x.trim().split(' as ')[0]).filter(Boolean)) if (!ex.has(n)) faltam.push(`${path.relative(RAIZ, f)}: ${n} de ${m[2]}`); }
  assert.deepEqual(faltam, []);
});
