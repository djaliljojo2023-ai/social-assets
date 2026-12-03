import fs from 'fs';
import pw from '/opt/node-tools/node_modules/playwright/index.js';
import path from 'path';
const FD = 'file://' + path.resolve('node_modules/@fontsource');
const ff = (fam, dir, w, file) => `@font-face{font-family:'${fam}';font-weight:${w};src:url('${FD}/${dir}/files/${file}-arabic-${w}-normal.woff2') format('woff2');}
@font-face{font-family:'${fam}';font-weight:${w};src:url('${FD}/${dir}/files/${file}-latin-${w}-normal.woff2') format('woff2');unicode-range:U+0000-00FF,U+2000-206F;}`;
export const FONTS = [
  ...[200, 300, 400, 500, 600, 700].map(w => ff('Readex', 'readex-pro', w, 'readex-pro')),
  ...[400, 500, 600, 700].map(w => ff('Messiri', 'el-messiri', w, 'el-messiri')),
  ...[400, 700].map(w => ff('Amiri', 'amiri', w, 'amiri')),
  ...[400, 500, 600, 700].map(w => ff('Reem', 'reem-kufi', w, 'reem-kufi')),
  ...[400, 700, 800, 900].map(w => ff('Kufi', 'noto-kufi-arabic', w, 'noto-kufi-arabic')),
].join('\n');
export const A = p => 'file://' + path.resolve(p);
export const page = (w, h, css, body) => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:'Readex','Noto Color Emoji',sans-serif;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
bdi,.ltr{unicode-bidi:isolate;direction:ltr}
${css}</style></head><body><div id="r" style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${body}</div></body></html>`;
const { chromium } = pw; let browser;
export async function render(items) {
  browser = browser || await chromium.launch();
  const ctx = await browser.newContext({ deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  for (const it of items) {
    await p.setViewportSize({ width: it.w, height: it.h });
    const f = path.resolve('out/_tmp.html'); fs.writeFileSync(f, it.html);
    await p.goto('file://' + f, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    await p.screenshot({ path: it.out, type: it.out.endsWith('.png') ? 'png' : 'jpeg', quality: 92 });
  }
  await ctx.close();
}
export async function close() { if (browser) await browser.close(); browser = null; }
