// node --test tests/ — as ferramentas sem navegador: a máscara de céu do med.mjs (regra 172) e a pasta da cena.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mascaraCeu, faixasCeu, saltos } from '../tools/med.mjs';
import { garanteLinks } from '../tools/comum.mjs';
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');   // a raiz do repositório

// quadro sintético: céu (degradê) em cima até a linha yC, um traço de tinta de 2 px, e embaixo a "parede"
function quadro(w, h, yC, ceu, parede) {
  const f = new Uint8Array(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = 3 * (y * w + x), c = y < yC ? ceu(y / yC) : y < yC + 2 ? [36, 23, 38] : parede;
    f[i] = c[0]; f[i + 1] = c[1]; f[i + 2] = c[2]; }
  return f;
}
const W = 60, H = 100, azul = k => [58 + 120 * k, 134 + 90 * k, 224 + 20 * k];

test('med: céu azul sobre parede laranja NÃO é céu cinza (a média da linha inteira dava cinza falso: regra 172)', () => {
  const f = quadro(W, H, 30, azul, [216, 150, 80]), m = mascaraCeu(f, W, H), fx = faixasCeu(f, m, W, H);
  assert.equal(m[50 * W + 10], 0, 'a parede não entra na máscara');
  assert.ok(fx.filter(Boolean).every(q => !q.cinza));
  // a média da linha inteira na faixa da borda (o med antigo) daria um tom de baixa saturação
  assert.ok(fx[6] === null || fx[6].ceu < 1);
});

test('med: pixels azuis e marrons misturados na borda da máscara NÃO viram céu cinza (a média engana)', () => {
  const f = new Uint8Array(W * H * 3);
  for (let i = 0; i < W * H; i++) { const azul = (i % 2) === 0, c = azul ? [100, 150, 220] : [150, 120, 70]; f.set(c, 3 * i); }
  const m = new Uint8Array(W * H).fill(1), fx = faixasCeu(f, m, W, H);
  assert.ok(fx.every(q => q && q.spread < 25), 'a média da faixa é cinza…');
  assert.ok(fx.every(q => !q.cinza), '…mas nenhum pixel é: não é céu cinza');
});

test('med: céu cinza de verdade FALHA (caso que precisa falhar)', () => {
  const f = quadro(W, H, 40, () => [128, 130, 134], [216, 150, 80]), fx = faixasCeu(f, mascaraCeu(f, W, H), W, H);
  assert.ok(fx.some(q => q && q.cinza));
});

test('med: salto de brilho > 30 dentro de 0,5 s aparece no topo da lista', () => {
  const L = Array.from({ length: 60 }, (_, i) => i < 30 ? 100 : 140);
  assert.ok(saltos(L)[0][0] > 30);
});

test('comum: garanteLinks cria lib/ e vendor/ relativos numa cena nova', () => {
  const d = fs.mkdtempSync(path.join(RAIZ, 'tests', '.tmp-cena-'));
  try {
    fs.writeFileSync(path.join(d, 'index.html'), ''); fs.writeFileSync(path.join(d, 'cena.js'), '');
    garanteLinks(d);
    for (const n of ['lib', 'vendor']) { const l = fs.readlinkSync(path.join(d, n)); assert.ok(!path.isAbsolute(l), `${n} → ${l} tem de ser relativo`); assert.ok(fs.existsSync(path.join(d, n))); }
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
});

test('nada preso a uma máquina ou a um dono: nenhum caminho de usuário nem nome de dono no código', () => {
  const ruins = [];
  const anda = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (['node_modules', '.git', 'historias', 'vendor', '.github'].includes(e.name) || e.isSymbolicLink() || e.name.startsWith('.tmp')) continue;
    const p = path.join(d, e.name); if (e.isDirectory()) anda(p); else if (/\.(m?js|sh|json)$/.test(e.name)) { const t = fs.readFileSync(p, 'utf8');
      for (const pad of ['/Us' + 'ers/', 'meu-' + 'box', 'diego' + 'fornalha']) if (t.includes(pad)) ruins.push(`${path.relative(RAIZ, p)}: ${pad}`); } } };
  anda(RAIZ);
  assert.deepEqual(ruins, []);
});
