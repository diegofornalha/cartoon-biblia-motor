// tools/comum.mjs — o que as ferramentas dividem: onde está o lemo-opuscar e os links lib/ e vendor/ da pasta da cena.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

// RAIZ = a pasta do módulo (lib/, tools/, vendor/, modelo/); no repositório ela é video-biblia/ e a raiz tem links para elas
export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// o renderizador lemo-opuscar: LEMO_DIR, ou o clone padrão em ~/.local/share/meu-bot-video/fontes/lemo-opuscar
export function lemoDir() {
  const d = process.env.LEMO_DIR || path.join(os.homedir(), '.local/share/meu-bot-video/fontes/lemo-opuscar');
  if (!fs.existsSync(path.join(d, 'core/render/page.mjs'))) {
    console.error(`lemo-opuscar não encontrado em ${d}.\n` +
      '  git clone https://github.com/lemomo-ai/lemo-opuscar "$LEMO_DIR" && cd "$LEMO_DIR" && git checkout 439b98a && npm install\n' +
      '  node node_modules/playwright-core/cli.js install chromium-headless-shell\n' +
      '  (ou aponte LEMO_DIR para um clone que já existe)');
    process.exit(2);
  }
  return d;
}

// a pasta da cena: um caminho, ou o nome de uma pasta em exemplos/, cenas/ ou historias/
export function pastaDaCena(arg) {
  if (!arg) { console.error('falta a pasta da cena (a que tem index.html)'); process.exit(2); }
  const bases = [process.cwd(), RAIZ, path.dirname(RAIZ)];   // o terminal na raiz do repositório, a pasta do módulo ou a de cima dela
  for (const d of [arg, ...bases.flatMap(b => ['exemplos', 'cenas', 'historias'].map(x => path.join(b, x, arg)))])
    if (fs.existsSync(path.join(d, 'index.html'))) return path.resolve(d);
  console.error(`não achei index.html em "${arg}" (nem em exemplos/, cenas/ ou historias/)`); process.exit(2);
}

// o servidor do lemo serve só a pasta da cena: lib/ e vendor/ entram por links relativos para a raiz do módulo
export function garanteLinks(dir) {
  for (const nome of ['lib', 'vendor']) {
    const alvo = path.join(dir, nome);
    if (nome === 'lib' && !fs.existsSync(path.join(dir, 'cena.js'))) continue;   // histórias antigas (acervo) não usam a lib/
    if (fs.existsSync(alvo)) continue;
    try { fs.unlinkSync(alvo); } catch {}
    fs.symlinkSync(path.relative(dir, path.join(RAIZ, nome)), alvo);
  }
}
