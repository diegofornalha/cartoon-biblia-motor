// máscara de CÉU: renderiza o quadro normal e com o céu magenta; pixel que muda = céu
import path from 'path'; import fs from 'fs';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = path.resolve(process.argv[2]), out = process.argv[3], passo = +process.argv[4] || 0.2;
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: false });
const DUR = await page.evaluate(() => window.DUR); const res = {};
for (let t = 0; t < DUR; t += passo) {
  res[t.toFixed(3)] = await page.evaluate(t => { const ev = window._ev; window.render(t); const g = document.getElementById('gl').getContext('webgl2') || document.getElementById('gl').getContext('webgl');
    const W = 1080, a = new Uint8Array(W * 1920 * 4), b = new Uint8Array(W * 1920 * 4); g.readPixels(0, 0, W, 1920, g.RGBA, g.UNSIGNED_BYTE, a);
    ev("skyMat.uniforms.top.value.set('#ff00ff'); skyMat.uniforms.hor.value.set('#ff00ff'); R.render(scene, cam);"); g.readPixels(0, 0, W, 1920, g.RGBA, g.UNSIGNED_BYTE, b);
    const m = []; for (let y = 0; y < 192; y++) for (let x = 0; x < 108; x++) { const i = ((1919 - (y * 10 + 5)) * W + x * 10 + 5) * 4; m.push(Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60 ? 1 : 0); }
    return m.join(''); }, t); }
fs.writeFileSync(out, JSON.stringify(res)); await browser.close(); closeServer();
