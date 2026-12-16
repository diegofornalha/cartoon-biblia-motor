// node historias/111-jesus-anda-aguas/partes/ev.mjs <t> "<expressão JS>" : renderiza o quadro t (?teste=dbg) e avalia a expressão na página (só para depurar)
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = path.resolve(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname)), '..');
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: false, q: 'teste=' + (process.env.TESTE || 'dbg') });
const t = +process.argv[2], ex = process.argv[3];
await page.evaluate(t => window.AUDIT(t), t);
console.log(JSON.stringify(await page.evaluate(ex => window.__ev(ex), ex)));
await browser.close(); closeServer();
