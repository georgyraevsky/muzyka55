import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, protocolTimeout: 120000 });
const p = await b.newPage();
for (const vp of [{n:'laptop',w:1440,h:900},{n:'mobile',w:390,h:844}]) {
  await p.setViewport({ width: vp.w, height: vp.h });
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle2' });
  await p.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    document.getElementById('instrument').scrollIntoView({ block: 'center' });
  });
  await p.evaluate(() => new Promise(r => setTimeout(r, 1500)));
  const r = await p.evaluate(() => {
    const img = document.querySelector('#instrument img');
    const card = document.querySelector('#instrument .instrument-card');
    const rc = card.getBoundingClientRect();
    return { loaded: img.complete && img.naturalWidth > 0, natural: img.naturalWidth+'x'+img.naturalHeight, cardH: Math.round(rc.height), ratio: (rc.height/rc.width).toFixed(2) };
  });
  console.log(vp.n + ': ' + JSON.stringify(r));
  await p.screenshot({ path: `shots/${vp.n}-instrument.png` });
}
await b.close();
