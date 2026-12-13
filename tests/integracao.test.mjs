// node --test tests/integracao.test.mjs — abre as páginas de verdade (precisa do lemo-opuscar em LEMO_DIR e do navegador do playwright).
// Sem o lemo, os testes são pulados (não falham). Cada regra nova da auditoria entra aqui com um caso que PRECISA falhar.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');   // a raiz do repositório

const LEMO = process.env.LEMO_DIR || path.join(os.homedir(), '.local/share/meu-bot-video/fontes/lemo-opuscar');
const temLemo = fs.existsSync(path.join(LEMO, 'core/render/page.mjs'));
const audit = (...a) => spawnSync(process.execPath, [path.join(RAIZ, 'tools/audit.mjs'), ...a], { cwd: RAIZ, encoding: 'utf8', env: { ...process.env, LEMO_DIR: LEMO } });
const opts = { skip: temLemo ? false : `lemo-opuscar não encontrado em ${LEMO}`, timeout: 600000 };

test('081: o começo passa sem erro', opts, () => {
  const r = audit('exemplos/081-galatas5', '--de', '0', '--ate', '3.7');
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

// casos que PRECISAM falhar (o ?teste= de cada cena muda um detalhe e a auditoria tem de pegar)
for (const [nome, de, ate, msg] of [
  ['citado', 0, 2.5, /citado na frase/],
  ['cangaPinos', 9, 9.5, /pinos para baixo/],
  ['golpe', 30, 30.5, /GOLPE/],
  ['semMoldura', 52, 52.3, /sem a moldura/],
  ['pilar', 30, 30.5, /primeiro plano/],
]) test(`081: ?teste=${nome} falha`, opts, () => {
  const r = audit('exemplos/081-galatas5', '--teste', nome, '--de', String(de), '--ate', String(ate), '--tudo');
  assert.equal(r.status, 1, r.stdout + r.stderr); assert.match(r.stdout, msg);
});
