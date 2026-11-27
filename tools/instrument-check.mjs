import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, protocolTimeout: 120000 });
const p = await b.newPage();
const errs = [];
p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 80)); });

for (const vp of [{n:'laptop',w:1440,h:900},{n:'tablet',w:768,h:1024},{n:'mobile',w:390,h:844}]) {
  await p.setViewport({ width: vp.w, height: vp.h });
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle2' });
  const r = await p.evaluate(() => {
    const s = document.getElementById('instrument');
    if (!s) return { error: 'секции нет' };
    const card = s.querySelector('.instrument-card');
    const img = s.querySelector('img');
    const rc = card.getBoundingClientRect();
    const ri = img.getBoundingClientRect();
    const cols = getComputedStyle(s.querySelector('.grid')).gridTemplateColumns;
    return {
      cardH: Math.round(rc.height),
      cardW: Math.round(rc.width),
      imgW: Math.round(ri.width),
      imgH: Math.round(ri.height),
      imgLoaded: img.complete && img.naturalWidth > 0,
      natural: img.naturalWidth + 'x' + img.naturalHeight,
      columns: cols,
      heading: s.querySelector('h2').textContent.slice(0, 42),
      items: s.querySelectorAll('ul li').length,
      iframes: s.querySelectorAll('iframe').length,
    };
  });
  console.log(vp.n + ': ' + JSON.stringify(r));
  await p.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    document.getElementById('instrument').scrollIntoView({ block: 'center' });
    await new Promise(r => setTimeout(r, 900));
  });
  await p.screenshot({ path: `shots/${vp.n}-instrument.png` });
}
console.log('консоль:', errs.length ? errs : 'чисто');
await b.close();
