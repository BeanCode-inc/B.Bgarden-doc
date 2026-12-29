// PDFの出し直し: node make-pdf.js（Node.js と Playwright が必要）
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(__dirname, 'index.html'));
  await p.emulateMedia({ media: 'print' });
  await p.evaluate(() => { document.querySelectorAll('a[href*="images/"]').forEach(a => a.removeAttribute('href')); return document.fonts.ready; });
  await p.waitForTimeout(800);
  await p.pdf({ path: path.join(__dirname, 'B.Bgarden_ご案内資料.pdf'), width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
