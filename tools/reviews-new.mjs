import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, protocolTimeout: 120000 });
const p = await b.newPage();
const errs = [];
p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 70)); });
for (const v of [{n:'laptop',w:1440,h:900,d:1},{n:'mobile',w:390,h:844,d:2}]) {
  await p.setViewport({ width: v.w, height: v.h, deviceScaleFactor: v.d });
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle2' });
  const r = await p.evaluate(() => {
    const s = document.getElementById('reviews');
    return {
      cards: s.querySelectorAll('article').length,
      blockquotes: s.querySelectorAll('blockquote').length,
      avitoLinks: s.querySelectorAll('a[href*="avito"]').length,
      rating: s.querySelector('.font-display')?.textContent.trim(),
      stars: s.querySelectorAll('svg').length,
      btnText: s.querySelector('a[href*="avito"]')?.textContent.trim(),
    };
  });
  console.log(v.n + ':', JSON.stringify(r));
  await p.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    document.getElementById('reviews').scrollIntoView({ block: 'center' });
    await new Promise(r => setTimeout(r, 900));
  });
  await p.screenshot({ path: `shots/${v.n}-reviews-new.png` });
}
console.log('консоль:', errs.length ? errs : 'чисто');
await b.close();
