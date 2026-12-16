// sonda: node partes/sonda.mjs <dir> <t> "<expressão JS no escopo do main.js>"  (renderiza t e devolve o valor da expressão)
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = path.resolve(process.argv[2]), t = +process.argv[3], ex = process.argv[4];
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: false, q: process.env.TESTE ? 'teste=' + process.env.TESTE : '' });
console.log(await page.evaluate(([t, ex]) => { window.render(t); return JSON.stringify(window._ev(ex)); }, [t, ex]));
await browser.close(); closeServer();
