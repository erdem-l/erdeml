// Rebuild static/uploads/resume.pdf from cv/resume.html.
// Run from the repository root: node cv/build.js  (needs Playwright with Chromium)
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(__dirname, 'resume.html')).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(__dirname, '..', 'static', 'uploads', 'resume.pdf'),
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  await browser.close();
})();
