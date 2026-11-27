import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, protocolTimeout: 150000 });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('https://georgyraevsky.github.io/muzyka55/', { waitUntil: 'networkidle2', timeout: 90000 });
const r = await p.evaluate(() => {
  const cards = [...document.querySelectorAll('#live-videos figure')];
  return cards.map((f, i) => {
    const rc = f.getBoundingClientRect();
    return (i+1) + '. ' + f.querySelector('video').getAttribute('src').split('/').pop().replace('.mp4','') + ' ' + Math.round(rc.width) + 'x' + Math.round(rc.height) + ' | ' + f.querySelector('figcaption p').textContent.trim();
  });
});
r.forEach(x => console.log(x));
await b.close();
