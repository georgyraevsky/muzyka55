import sharp from 'sharp';
import fs from 'node:fs';
await sharp('assets/images/roland-fr8x.webp')
  .resize({ width: 820, withoutEnlargement: true })
  .webp({ quality: 78, effort: 6, alphaQuality: 88 })
  .toFile('assets/images/roland-fr8x-opt.webp');
const m = await sharp('assets/images/roland-fr8x-opt.webp').metadata();
const sz = fs.statSync('assets/images/roland-fr8x-opt.webp').size;
console.log('оптимизировано:', m.width + 'x' + m.height, (sz/1024).toFixed(0) + ' КБ');
