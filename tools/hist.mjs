import sharp from 'sharp';

const src = 'shots/roland/crop.png';
const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

// Гистограмма яркости
const hist = new Array(26).fill(0);
for (let i = 0; i < W * H; i++) hist[Math.min(25, Math.floor(data[i] / 10))]++;
console.log('гистограмма (по 10 единиц):');
hist.forEach((c, i) => {
  const pct = (100 * c / (W * H)).toFixed(1);
  if (c > 0) console.log(`  ${String(i * 10).padStart(3)}-${String(i * 10 + 9).padStart(3)}: ${'#'.repeat(Math.round(Number(pct) / 2))} ${pct}%`);
});

// Яркость фона в разных точках кадра (по краям)
console.log('\nяркость по краям:');
for (let gy = 0; gy < 5; gy++) {
  let row = '';
  for (let gx = 0; gx < 10; gx++) {
    let s = 0, c = 0;
    for (let y = Math.floor(gy * H / 5); y < Math.floor((gy + 1) * H / 5); y += 4)
      for (let x = Math.floor(gx * W / 10); x < Math.floor((gx + 1) * W / 10); x += 4) { s += data[y * W + x]; c++; }
    row += String(Math.round(s / c)).padStart(4);
  }
  console.log(row);
}