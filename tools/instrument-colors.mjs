import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, protocolTimeout: 120000 });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle2' });
const r = await p.evaluate(() => {
  const s = document.getElementById('instrument');
  const out = [];
  // проверяем контраст текстов
  const check = (el, label) => {
    if (!el) return;
    const cs = getComputedStyle(el);
    out.push({ label, color: cs.color, size: cs.fontSize, weight: cs.fontWeight });
  };
  check(s.querySelector('p.text-bronze') || s.querySelector('header p'), 'надзаголовок');
  check(s.querySelector('h2'), 'заголовок');
  check(s.querySelector('h2 + p'), 'абзац');
  check(s.querySelector('ul li p'), 'тезис');
  check(s.querySelector('ul li p span'), 'ключевое слово');
  return { texts: out, sectionIds: [...document.querySelectorAll('section[id]')].map(x=>x.id) };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
