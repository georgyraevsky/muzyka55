import sharp from 'sharp';
import fs from 'node:fs';

// Исходник с чисто белым фоном (255/255/255 по краям).
// Делаем белое прозрачным, тень сохраняем полупрозрачной — она
// естественно ляжет на светлую карточку.
const src = 'shots/roland/fr-8x-bk_angle_gal.jpg';

const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const rgba = await sharp(src).ensureAlpha().raw().toBuffer();

const LOW = 228;   // темнее — полностью объект
const HIGH = 252;  // светлее — полностью фон

for (let i = 0; i < W * H; i++) {
  const g = data[i];
  let a;
  if (g <= LOW) a = 255;
  else if (g >= HIGH) a = 0;
  else a = Math.round(255 * (HIGH - g) / (HIGH - LOW));
  rgba[i * 4 + 3] = a;
}

await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .trim({ threshold: 1 })
  .resize({ width: 1100, withoutEnlargement: true })
  .webp({ quality: 90, effort: 6, alphaQuality: 100 })
  .toFile('assets/images/roland-fr8x.webp');

const m = await sharp('assets/images/roland-fr8x.webp').metadata();
const sz = fs.statSync('assets/images/roland-fr8x.webp').size;
console.log('итог:', `${m.width}x${m.height}`, (sz / 1024).toFixed(0) + ' КБ', 'альфа:', m.hasAlpha, 'ratio:', (m.width / m.height).toFixed(2));